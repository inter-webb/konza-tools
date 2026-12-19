package services

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
	"testing"

	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

// fakeClaude answers every request the same way and records the last body.
func fakeClaude(t *testing.T, status int, body string) (*Writer, *string) {
	t.Helper()
	var sent string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, _ := io.ReadAll(r.Body)
		sent = string(raw)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(status)
		_, _ = io.WriteString(w, body)
	}))
	t.Cleanup(server.Close)
	return NewWriter("secret", option.WithBaseURL(server.URL), option.WithMaxRetries(0)), &sent
}

func message(stopReason, text string) string {
	raw, _ := json.Marshal(map[string]any{
		"id": "msg_1", "type": "message", "role": "assistant", "model": "claude-opus-5-5",
		"stop_reason": stopReason,
		"content":     []any{map[string]any{"type": "text", "text": text}},
		"usage":       map[string]any{"input_tokens": 1, "output_tokens": 1},
	})
	return string(raw)
}

var seller = Background{
	Kind: "cv", Ad: "Cashier wanted",
	Work: []Entry{{Title: "Shop assistant", Details: "sold things"}, {Title: "Driver"}},
}

func TestWriteKeepsOnlyTextForJobsWithDetails(t *testing.T) {
	writer, sent := fakeClaude(t, 200, message("end_turn",
		`{"about":"Careful.","work":[{"number":1,"details":"Served customers"},{"number":2,"details":"made up"},{"number":3,"details":"no such job"},{"number":0,"details":"x"}],"skills":""}`))
	draft, err := writer.Write(context.Background(), seller)
	if err != nil {
		t.Fatal(err)
	}
	want := Draft{About: "Careful.", Work: []JobDetails{{Number: 1, Details: "Served customers"}}}
	if !reflect.DeepEqual(draft, want) {
		t.Errorf("got %+v, want %+v", draft, want)
	}
	for _, part := range []string{`"model":"claude-opus-5-5"`, "Cashier wanted", "Never add or guess", `"json_schema"`, `"fallbacks":"default"`} {
		if !strings.Contains(*sent, part) {
			t.Errorf("the request lacks %s: %s", part, *sent)
		}
	}
}

func TestWriteLetter(t *testing.T) {
	writer, sent := fakeClaude(t, 200, message("end_turn", `{"letter":"I would like this job."}`))
	draft, err := writer.Write(context.Background(), Background{Kind: "letter", Ad: "Cashier", Letter: "I sell"})
	if err != nil || draft.Letter != "I would like this job." {
		t.Errorf("draft = %+v, err = %v", draft, err)
	}
	if !strings.Contains(*sent, "job application letter") {
		t.Errorf("sent %s", *sent)
	}
}

func TestWriteFails(t *testing.T) {
	tests := map[string]struct {
		status   int
		body     string
		declined bool
	}{
		"declined":       {200, message("refusal", ""), true},
		"cut off":        {200, message("max_tokens", `{"about":"a`), false},
		"not JSON":       {200, message("end_turn", "hello"), false},
		"nothing in it":  {200, message("end_turn", `{"about":"","work":[],"skills":""}`), false},
		"refused by API": {400, `{"type":"error","error":{"type":"invalid_request_error","message":"sold things"}}`, false},
	}
	for name, tt := range tests {
		t.Run(name, func(t *testing.T) {
			writer, _ := fakeClaude(t, tt.status, tt.body)
			_, err := writer.Write(context.Background(), seller)
			if err == nil || errors.Is(err, ErrDeclined) != tt.declined {
				t.Fatalf("err = %v", err)
			}
			if strings.Contains(err.Error(), "sold things") {
				t.Error("the error shows what the user typed")
			}
		})
	}
}

func TestWriteWithoutAnAnswer(t *testing.T) {
	writer := NewWriter("secret", option.WithBaseURL("http://127.0.0.1:0"), option.WithMaxRetries(0))
	if _, err := writer.Write(context.Background(), seller); err == nil {
		t.Error("want an error")
	}
}
