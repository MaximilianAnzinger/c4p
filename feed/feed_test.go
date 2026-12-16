package main

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"
	"unicode/utf8"
)

func exampleEvent() calendarEvent {
	return calendarEvent{Venue: "icer", Kind: "required", Matches: []callMatch{{Topics: []string{"Education"}, Type: "Paper"}, {Topics: []string{"AI"}, Type: "Workshop"}}, Block: "BEGIN:VEVENT\r\nUID:stable@c4p\r\nDTSTAMP:20271201T120000Z\r\nDTSTART:20270112T115900Z\r\nSUMMARY:Paper\r\nEND:VEVENT\r\n"}
}

func TestFilters(t *testing.T) {
	e := exampleEvent()
	for _, tc := range []struct {
		q    string
		want bool
	}{
		{"", true}, {"topic=Education&type=Workshop", false}, {"venue=icer&venue=iticse&topic=AI&type=Workshop", true}, {"dates=attendance", false}, {"dates=required", true}, {"venue=missing", false},
	} {
		q := httptest.NewRequest("GET", "/feed.ics?"+tc.q, nil).URL.Query()
		if got := matches(e, filters(q)); got != tc.want {
			t.Errorf("matches %s = %v", tc.q, got)
		}
	}
	f := filters(url.Values{"venue": {"iticse", "icer", "icer", ""}, "month": {"2027-01"}})
	if got := f.Encode(); got != "venue=icer&venue=iticse" {
		t.Fatal(got)
	}
}

func TestFoldedCalendarName(t *testing.T) {
	name := calendarHeader(url.Values{"topic": {strings.Repeat("é", 45) + ",\\;\n"}})
	for _, line := range strings.Split(name, "\r\n") {
		if len(line) > 75 || !utf8.ValidString(line) {
			t.Fatalf("invalid line %q", line)
		}
	}
	if !strings.Contains(strings.ReplaceAll(name, "\r\n ", ""), `\,\\\; `) {
		t.Fatal(name)
	}
}

func TestFeedLifecycle(t *testing.T) {
	now := time.Date(2026, 12, 16, 0, 0, 0, 0, time.UTC)
	e := exampleEvent()
	s := snapshot{Version: 2, PublishedAt: now, Events: []calendarEvent{e}}
	var calls atomic.Int32
	var body atomic.Value
	body.Store("")
	publish := func() {
		raw, err := json.Marshal(s)
		if err != nil {
			t.Fatal(err)
		}
		body.Store(string(raw))
	}
	origin := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		calls.Add(1)
		data := body.Load().(string)
		if data == "" {
			w.WriteHeader(503)
			return
		}
		io.WriteString(w, data)
	}))
	defer origin.Close()
	c := &catalogCache{url: origin.URL, now: func() time.Time { return now }, client: origin.Client()}
	h := serve(c)
	req := func(method, path, tag string) *httptest.ResponseRecorder {
		r := httptest.NewRequest(method, path, nil)
		if tag != "" {
			r.Header.Set("If-None-Match", tag)
		}
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		return w
	}
	if req("GET", "/livez", "").Code != 200 || calls.Load() != 0 {
		t.Fatal("liveness fetched upstream")
	}
	if req("GET", "/readyz", "").Code != 503 || req("GET", "/feed.ics", "").Code != 503 || calls.Load() != 1 {
		t.Fatal("cold error/backoff")
	}

	now = now.Add(retryInterval)
	publish()
	var wg sync.WaitGroup
	for range 12 {
		wg.Go(func() {
			if c.get() == nil {
				t.Error("missing snapshot")
			}
		})
	}
	wg.Wait()
	if req("GET", "/readyz", "").Code != 200 || calls.Load() != 2 {
		t.Fatal("expected a single successful refresh")
	}
	initial := req("GET", "/feed.ics?venue=icer", "")
	if initial.Code != 200 || !strings.Contains(initial.Body.String(), e.Block) {
		t.Fatal(initial)
	}
	tag := initial.Header().Get("ETag")
	if tag == "" || req("GET", "/feed.ics?venue=icer&venue=icer&view=month", "W/"+tag).Code != 304 {
		t.Fatal("invalid validator")
	}
	head := req("HEAD", "/feed.ics?venue=icer", "")
	if head.Code != 200 || head.Body.Len() != 0 || head.Header().Get("Content-Length") != strconv.Itoa(initial.Body.Len()) {
		t.Fatal("invalid HEAD representation")
	}
	empty := req("GET", "/feed.ics?topic=missing", "")
	if empty.Code != 200 || strings.Contains(empty.Body.String(), "BEGIN:VEVENT") || !strings.Contains(empty.Body.String(), "BEGIN:VTIMEZONE") {
		t.Fatal("invalid empty subscription")
	}

	now = now.Add(refreshInterval)
	s.Events = append(s.Events, e)
	publish()
	if got := req("GET", "/feed.ics?venue=icer", ""); got.Body.String() != initial.Body.String() {
		t.Fatal("invalid snapshot replaced last valid feed")
	}
	if req("GET", "/readyz", "").Code != 200 {
		t.Fatal("outage removed usable pod")
	}
	now = now.Add(retryInterval)
	e.Block = strings.Replace(e.Block, "20270112T115900Z", "20270114T115900Z", 1)
	s.Events = []calendarEvent{e}
	publish()
	got := req("GET", "/feed.ics?venue=icer", tag)
	if got.Code != 200 || !strings.Contains(got.Body.String(), e.Block) || got.Header().Get("ETag") == tag {
		t.Fatal("correction lost its identity or validator")
	}
	if req("POST", "/feed.ics", "").Code != 405 || req("GET", "/unknown", "").Code != 404 {
		t.Fatal("unexpected method/path handling")
	}
}
