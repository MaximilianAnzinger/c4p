package main

import (
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"slices"
	"strconv"
	"strings"
	"unicode/utf8"
)

// An empty VCALENDAR still requires one component (RFC 5545 section 3.6).
const emptyTimezone = "BEGIN:VTIMEZONE\r\nTZID:UTC\r\nBEGIN:STANDARD\r\nDTSTART:19700101T000000\r\nTZOFFSETFROM:+0000\r\nTZOFFSETTO:+0000\r\nEND:STANDARD\r\nEND:VTIMEZONE\r\n"
const calendarEnd = "END:VCALENDAR\r\n"

func filters(q url.Values) url.Values {
	selected := url.Values{}
	for _, key := range []string{"venue", "topic", "type"} {
		for _, v := range q[key] {
			if v != "" {
				selected.Add(key, v)
			}
		}
		slices.Sort(selected[key])
		if len(selected[key]) > 0 {
			selected[key] = slices.Compact(selected[key])
		}
	}
	if d := q.Get("dates"); d == "required" || d == "attendance" {
		selected.Set("dates", d)
	}
	return selected
}

func matches(e calendarEvent, f url.Values) bool {
	if vs := f["venue"]; len(vs) > 0 && !slices.Contains(vs, e.Venue) {
		return false
	}
	if d := f.Get("dates"); d != "" && d != e.Kind {
		return false
	}
	topics, types := f["topic"], f["type"]
	if len(topics) == 0 && len(types) == 0 {
		return true
	}
	for _, m := range e.Matches {
		if len(types) > 0 && !slices.Contains(types, m.Type) {
			continue
		}
		if len(topics) == 0 {
			return true
		}
		for _, t := range m.Topics {
			if slices.Contains(topics, t) {
				return true
			}
		}
	}
	return false
}

// RFC 5545 counts the continuation space in each line's 75-octet budget.
func foldedLine(line string) string {
	var out strings.Builder
	width := 0
	for _, r := range line {
		n := utf8.RuneLen(r)
		if width+n > 75 {
			out.WriteString("\r\n ")
			width = 1
		}
		out.WriteRune(r)
		width += n
	}
	out.WriteString("\r\n")
	return out.String()
}
func calendarHeader(f url.Values) string {
	labels := []string{"C4P"}
	for _, key := range []string{"venue", "topic", "type"} {
		labels = append(labels, f[key]...)
	}
	switch f.Get("dates") {
	case "required":
		labels = append(labels, "Required deadlines")
	case "attendance":
		labels = append(labels, "Attendance")
	}
	name := strings.Map(func(r rune) rune {
		if r < 32 || r == 127 {
			return ' '
		}
		return r
	}, strings.Join(labels, " · "))
	name = strings.NewReplacer("\\", "\\\\", ",", "\\,", ";", "\\;").Replace(name)
	return "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//C4P//Conference calendar//EN\r\n" + foldedLine("NAME:"+name) + foldedLine("X-WR-CALNAME:"+name)
}

func serve(cache *catalogCache) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/feed.ics" && r.URL.Path != "/livez" && r.URL.Path != "/readyz" {
			http.NotFound(w, r)
			return
		}
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			w.Header().Set("Allow", "GET, HEAD")
			w.WriteHeader(http.StatusMethodNotAllowed)
			return
		}
		if r.URL.Path == "/livez" {
			w.WriteHeader(http.StatusOK)
			return
		}
		s := cache.get()
		if s == nil {
			w.Header().Set("Cache-Control", "no-store")
			w.Header().Set("Retry-After", strconv.Itoa(int(retryInterval.Seconds())))
			w.WriteHeader(http.StatusServiceUnavailable)
			return
		}
		if r.URL.Path == "/readyz" {
			w.WriteHeader(http.StatusOK)
			return
		}
		feedResponse(w, r, s)
	})
}
func feedResponse(w http.ResponseWriter, r *http.Request, s *snapshot) {
	f := filters(r.URL.Query())
	// One hash over the snapshot per refresh. Conditional polls do not scan any events.
	etag := fmt.Sprintf(`"%x"`, sha256.Sum256([]byte("c4p-feed-v2\x00"+string(s.revision[:])+f.Encode())))
	w.Header().Set("ETag", etag)
	w.Header().Set("Cache-Control", "public, no-cache")
	for tag := range strings.SplitSeq(r.Header.Get("If-None-Match"), ",") {
		tag = strings.TrimSpace(tag)
		if tag == "*" || strings.TrimPrefix(tag, "W/") == etag {
			w.WriteHeader(http.StatusNotModified)
			return
		}
	}
	header := calendarHeader(f)
	size := len(header) + len(calendarEnd)
	var blocks []string
	for _, e := range s.Events {
		if matches(e, f) {
			blocks = append(blocks, e.Block)
			size += len(e.Block)
		}
	}
	if len(blocks) == 0 {
		blocks = append(blocks, emptyTimezone)
		size += len(emptyTimezone)
	}
	w.Header().Set("Content-Type", "text/calendar; charset=utf-8")
	w.Header().Set("Content-Length", strconv.Itoa(size))
	w.WriteHeader(http.StatusOK)
	if r.Method == http.MethodHead {
		return
	}
	if _, err := io.WriteString(w, header); err != nil {
		return
	}
	for _, block := range blocks {
		if _, err := io.WriteString(w, block); err != nil {
			return
		}
	}
	io.WriteString(w, calendarEnd)
}
