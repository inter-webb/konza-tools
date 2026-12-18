package services

import (
	"context"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// fakeLipila answers every request the same way and records the last one.
func fakeLipila(t *testing.T, status int, body string) (*Lipila, *http.Request, *string) {
	t.Helper()
	var seen http.Request
	var sent string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seen = *r
		raw, _ := io.ReadAll(r.Body)
		sent = string(raw)
		w.WriteHeader(status)
		_, _ = io.WriteString(w, body)
	}))
	t.Cleanup(server.Close)
	return NewLipila(server.URL, "secret"), &seen, &sent
}

func TestChargeSendsWhatLipilaExpects(t *testing.T) {
	lipila, seen, sent := fakeLipila(t, http.StatusOK, `{"status":"Pending"}`)
	if err := lipila.Charge(context.Background(), "konza-1", "260971234567", "2.50"); err != nil {
		t.Fatal(err)
	}
	if seen.Method != http.MethodPost || seen.URL.Path != "/api/v1/collections/mobile-money" {
		t.Errorf("called %s %s", seen.Method, seen.URL.Path)
	}
	if seen.Header.Get("x-api-key") != "secret" || seen.Header.Get("Content-Type") != "application/json" {
		t.Errorf("headers = %v", seen.Header)
	}
	want := `{"accountNumber":"260971234567","amount":2.50,"currency":"ZMW","narration":"Konza","referenceId":"konza-1"}`
	if *sent != want {
		t.Errorf("sent %s, want %s", *sent, want)
	}
}

func TestChargeAnswers(t *testing.T) {
	unclear := errors.New("any other error")
	tests := map[string]struct {
		status int
		body   string
		want   error
	}{
		"accepted":               {200, `{}`, nil},
		"accepted, odd body":     {200, `<html>`, nil},
		"same reference again":   {400, `{"errors":{"generalErrors":["Reference Id: x is not unique"]}}`, nil},
		"bad phone":              {400, `{"errors":{"accountNumber":["Invalid phone 260971234567"]}}`, ErrRejected},
		"bad key":                {401, ``, ErrUnavailable},
		"too many requests":      {429, ``, ErrUnavailable},
		"server error":           {500, `260971234567`, unclear},
		"redirect, not followed": {307, ``, unclear},
	}
	for name, tt := range tests {
		t.Run(name, func(t *testing.T) {
			lipila, _, _ := fakeLipila(t, tt.status, tt.body)
			err := lipila.Charge(context.Background(), "konza-1", "260971234567", "5")
			if tt.want == unclear {
				if err == nil || errors.Is(err, ErrRejected) || errors.Is(err, ErrUnavailable) {
					t.Errorf("err = %v, want an unclear one", err)
				}
			} else if !errors.Is(err, tt.want) {
				t.Errorf("err = %v, want %v", err, tt.want)
			}
			if err != nil && strings.Contains(err.Error(), "260971234567") {
				t.Error("the error shows the payer's number")
			}
		})
	}
}

func TestStatus(t *testing.T) {
	tests := map[string]struct {
		status  int
		body    string
		want    string
		wantErr bool
	}{
		"paid":              {200, `{"status":"Successful"}`, StatusPaid, false},
		"failed":            {200, `{"status":"Failed"}`, StatusFailed, false},
		"pending":           {200, `{"status":"Pending"}`, StatusPending, false},
		"unknown word":      {200, `{"status":"Held"}`, StatusPending, false},
		"unknown reference": {404, ``, StatusNotFound, false},
		"404 from a proxy":  {404, `<html>`, "", true},
		"server error":      {500, ``, "", true},
		"unreadable answer": {200, `<html>`, "", true},
	}
	for name, tt := range tests {
		t.Run(name, func(t *testing.T) {
			lipila, seen, _ := fakeLipila(t, tt.status, tt.body)
			got, err := lipila.Status(context.Background(), "konza-1")
			if got != tt.want || (err != nil) != tt.wantErr {
				t.Errorf("got %q, %v", got, err)
			}
			if seen.URL.RequestURI() != "/api/v1/collections/check-status?referenceId=konza-1" {
				t.Errorf("called %s", seen.URL.RequestURI())
			}
			if _, ok := seen.Header["Content-Type"]; ok {
				t.Error("a GET must not have a Content-Type")
			}
		})
	}
}

func TestNoAnswer(t *testing.T) {
	lipila := NewLipila("http://127.0.0.1:0", "secret")
	if err := lipila.Charge(context.Background(), "r", "260971234567", "5"); err == nil {
		t.Error("Charge: want an error")
	}
	if _, err := lipila.Status(context.Background(), "r"); err == nil {
		t.Error("Status: want an error")
	}
}

func TestNormalizePhone(t *testing.T) {
	tests := map[string]string{
		"0971234567":        "260971234567",
		"971234567":         "260971234567",
		"260971234567":      "260971234567",
		"+260 97 123-4567":  "260971234567",
		"097123456":         "260097123456", // nine digits; Lipila refuses it
		"12345":             "",
		"":                  "",
		"+27 82 123 45678":  "",
		"09712345671234567": "",
		"call me":           "",
	}
	for raw, want := range tests {
		if got := NormalizePhone(raw); got != want {
			t.Errorf("NormalizePhone(%q) = %q, want %q", raw, got, want)
		}
	}
}
