package main

import (
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net/http"
	"strings"
	"sync"
	"time"
)

const refreshInterval = 5 * time.Minute
const retryInterval = 30 * time.Second
const maxSnapshotBytes = 16 << 20

type callMatch struct {
	Topics []string `json:"topic"`
	Type   string   `json:"type"`
}
type calendarEvent struct {
	Venue   string      `json:"venue"`
	Kind    string      `json:"kind"`
	Matches []callMatch `json:"matches"`
	Block   string      `json:"block"`
}
type snapshot struct {
	Version     int             `json:"version"`
	PublishedAt time.Time       `json:"publishedAt"`
	Events      []calendarEvent `json:"events"`
	revision    [32]byte
}

// Check the published artifact before replacing the last good calendar.
func parseSnapshot(data []byte) (*snapshot, error) {
	var s snapshot
	if err := json.Unmarshal(data, &s); err != nil {
		return nil, err
	}
	if s.Version != 2 || s.PublishedAt.IsZero() || s.Events == nil {
		return nil, errors.New("invalid calendar snapshot header")
	}
	uids := make(map[string]bool, len(s.Events))
	for _, e := range s.Events {
		switch e.Kind {
		case "required", "optional", "information", "opens", "attendance":
		default:
			return nil, errors.New("unknown event kind")
		}
		if e.Venue == "" || e.Matches == nil {
			return nil, errors.New("missing filter metadata")
		}
		for _, m := range e.Matches {
			if m.Type == "" || m.Topics == nil {
				return nil, errors.New("missing call metadata")
			}
		}
		uid := eventUID(e.Block)
		if uid == "" || uids[uid] {
			return nil, errors.New("invalid VEVENT or duplicate UID")
		}
		uids[uid] = true
	}
	s.revision = sha256.Sum256(data)
	return &s, nil
}

func eventUID(block string) string {
	body, ok := strings.CutPrefix(block, "BEGIN:VEVENT\r\n")
	if !ok {
		return ""
	}
	body, ok = strings.CutSuffix(body, "\r\nEND:VEVENT\r\n")
	if !ok {
		return ""
	}
	body = strings.ReplaceAll(strings.ReplaceAll(body, "\r\n ", ""), "\r\n\t", "")
	var uid string
	var hasStart, hasStamp bool
	for line := range strings.SplitSeq(body, "\r\n") {
		key, value, ok := strings.Cut(line, ":")
		if !ok || strings.ContainsAny(line, "\r\n\x00") {
			return ""
		}
		switch key {
		case "BEGIN", "END":
			return ""
		case "UID":
			if uid != "" || value == "" {
				return ""
			}
			uid = value
		case "DTSTART;VALUE=DATE", "DTSTART", "DTSTAMP":
			layout := "20060102T150405Z"
			if key == "DTSTART;VALUE=DATE" {
				layout = "20060102"
			}
			if _, err := time.Parse(layout, value); err != nil {
				return ""
			}
			if key == "DTSTAMP" {
				hasStamp = true
			} else {
				hasStart = true
			}
		}
	}
	if !hasStart || !hasStamp {
		return ""
	}
	return uid
}

type catalogCache struct {
	mu           sync.Mutex
	url          string
	client       *http.Client
	now          func() time.Time
	latest       *snapshot
	refreshAfter time.Time
}

func (c *catalogCache) get() *snapshot {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.now().Before(c.refreshAfter) {
		return c.latest
	}
	next, err := c.fetch()
	if err != nil {
		log.Printf("calendar catalog refresh: %v", err)
		c.refreshAfter = c.now().Add(retryInterval)
		return c.latest
	}
	c.latest = next
	c.refreshAfter = c.now().Add(refreshInterval)
	return c.latest
}

func (c *catalogCache) fetch() (*snapshot, error) {
	res, err := c.client.Get(c.url)
	if err != nil {
		return nil, err
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("upstream HTTP %d", res.StatusCode)
	}
	data, err := io.ReadAll(io.LimitReader(res.Body, maxSnapshotBytes+1))
	if err != nil {
		return nil, err
	}
	if len(data) > maxSnapshotBytes {
		return nil, errors.New("calendar snapshot exceeds 16 MiB")
	}
	return parseSnapshot(data)
}
