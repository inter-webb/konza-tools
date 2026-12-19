package routes

import (
	"context"
	"errors"
	"strings"
	"testing"

	"github.com/gofiber/fiber/v2"

	"github.com/thompsonmanda08/konza-tools/backend/config"
	"github.com/thompsonmanda08/konza-tools/backend/handlers"
	"github.com/thompsonmanda08/konza-tools/backend/services"
)

type fakeWriter struct {
	err   error
	calls int
}

func (w *fakeWriter) Write(context.Context, services.Background) (services.Draft, error) {
	w.calls++
	return services.Draft{Letter: "Hello"}, w.err
}

func draftsApp(writer handlers.Writer) *fiber.App {
	app := fiber.New()
	addDrafts(app, handlers.Drafts{Writer: writer})
	return app
}

const goodDraft = `{"kind":"letter","ad":"Cashier","work":[{"title":"Driver"}]}`

func TestDraft(t *testing.T) {
	tests := map[string]struct {
		body       string
		err        error
		wantStatus int
		wantCall   bool
	}{
		"written":          {goodDraft, nil, 200, true},
		"not JSON":         {`{`, nil, 400, false},
		"unknown kind":     {`{"kind":"poem","ad":"Cashier","about":"me"}`, nil, 400, false},
		"no advert":        {`{"kind":"cv","ad":" ","about":"me"}`, nil, 400, false},
		"advert too long":  {`{"kind":"cv","ad":"` + strings.Repeat("a", 6001) + `","about":"me"}`, nil, 400, false},
		"nothing to go on": {`{"kind":"cv","ad":"Cashier","work":[{"dates":"2020"}]}`, nil, 400, false},
		"declined":         {goodDraft, services.ErrDeclined, 422, true},
		"not available":    {goodDraft, errors.New("down"), 502, true},
	}
	for name, tt := range tests {
		t.Run(name, func(t *testing.T) {
			writer := &fakeWriter{err: tt.err}
			status, body := call(t, draftsApp(writer), "POST", "/cv/draft", tt.body)
			if status != tt.wantStatus || (writer.calls == 1) != tt.wantCall {
				t.Errorf("got %d %s after %d calls", status, body, writer.calls)
			}
			if status == 200 && body != `{"letter":"Hello"}` || status != 200 && !strings.Contains(body, `"error"`) {
				t.Errorf("body = %s", body)
			}
		})
	}
}

func TestDraftsAreLimitedAndOffWithoutAKey(t *testing.T) {
	writer := &fakeWriter{}
	app := draftsApp(writer)
	for range 10 {
		call(t, app, "POST", "/cv/draft", goodDraft)
	}
	if status, _ := call(t, app, "POST", "/cv/draft", goodDraft); status != 429 || writer.calls != 10 {
		t.Errorf("got %d after %d calls, want 429 after 10", status, writer.calls)
	}

	cfg := config.Config{WebOrigin: origin}
	if status, _ := call(t, New(cfg), "POST", "/cv/draft", "{}"); status != 404 {
		t.Errorf("without a key: got %d, want 404", status)
	}
	cfg.AnthropicKey = "key"
	if status, _ := call(t, New(cfg), "POST", "/cv/draft", "{}"); status != 400 {
		t.Errorf("with a key: got %d, want 400", status)
	}
}
