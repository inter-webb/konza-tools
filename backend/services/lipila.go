// Package services holds the work behind the handlers.
package services

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"time"
)

// What Lipila says about a payment.
const (
	StatusPaid     = "paid"
	StatusPending  = "pending"
	StatusFailed   = "failed"
	StatusNotFound = "not_found"
)

// Both errors mean that Lipila did not accept the payment, so no prompt was
// sent. After any other error the payment may exist: check its status.
var (
	ErrRejected    = errors.New("lipila rejected the payment details")
	ErrUnavailable = errors.New("lipila refused the request")
)

// Lipila collects mobile money through https://docs.lipila.io. The payer
// approves a PIN prompt on their phone. Our reference is also the status key.
type Lipila struct {
	baseURL string
	apiKey  string
	client  *http.Client
}

func NewLipila(baseURL, apiKey string) *Lipila {
	return &Lipila{
		baseURL: baseURL,
		apiKey:  apiKey,
		client: &http.Client{
			Timeout: 20 * time.Second,
			// Following a redirect could send the same charge again
			CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse },
		},
	}
}

// Charge asks the payer to approve amount kwacha. Sending the same reference
// again is safe: Lipila refuses duplicates, so nobody is charged twice.
func (l *Lipila) Charge(ctx context.Context, reference, phone, amount string) error {
	body, err := json.Marshal(map[string]any{
		"referenceId":   reference,
		"amount":        json.Number(amount),
		"narration":     "Konza",
		"accountNumber": phone,
		"currency":      "ZMW",
	})
	if err != nil {
		return err
	}
	status, raw, err := l.send(ctx, http.MethodPost, "/api/v1/collections/mobile-money", body)
	if err != nil {
		return err
	}
	// Errors carry the status code only: the body can repeat the payer's number
	switch {
	case status >= 200 && status <= 299:
		return nil
	case status == http.StatusBadRequest && strings.Contains(strings.ToLower(string(raw)), "is not unique"):
		return nil
	case status == http.StatusBadRequest:
		return ErrRejected
	case status == http.StatusUnauthorized, status == http.StatusForbidden, status == http.StatusTooManyRequests:
		return fmt.Errorf("%w: HTTP %d", ErrUnavailable, status)
	}
	return fmt.Errorf("lipila: HTTP %d", status)
}

// Status looks a payment up by our reference.
func (l *Lipila) Status(ctx context.Context, reference string) (string, error) {
	status, raw, err := l.send(ctx, http.MethodGet,
		"/api/v1/collections/check-status?referenceId="+url.QueryEscape(reference), nil)
	if err != nil {
		return "", err
	}
	// Lipila answers an unknown reference with an empty 404. One with a body
	// comes from something else, such as a proxy.
	if status == http.StatusNotFound && len(raw) == 0 {
		return StatusNotFound, nil
	}
	if status != http.StatusOK {
		return "", fmt.Errorf("lipila: HTTP %d", status)
	}
	var answer struct {
		Status string `json:"status"`
	}
	if err := json.Unmarshal(raw, &answer); err != nil {
		return "", errors.New("lipila: unreadable status")
	}
	switch strings.ToLower(answer.Status) {
	case "successful", "success":
		return StatusPaid, nil
	case "failed", "failure":
		return StatusFailed, nil
	}
	return StatusPending, nil
}

func (l *Lipila) send(ctx context.Context, method, path string, body []byte) (int, []byte, error) {
	req, err := http.NewRequestWithContext(ctx, method, l.baseURL+path, bytes.NewReader(body))
	if err != nil {
		return 0, nil, err
	}
	req.Header.Set("Accept", "application/json")
	req.Header.Set("x-api-key", l.apiKey)
	if body != nil { // Lipila refuses a GET that has a Content-Type
		req.Header.Set("Content-Type", "application/json")
	}
	res, err := l.client.Do(req)
	if err != nil {
		return 0, nil, err
	}
	defer res.Body.Close()
	raw, err := io.ReadAll(io.LimitReader(res.Body, 64*1024))
	return res.StatusCode, raw, err
}

var (
	phoneRE    = regexp.MustCompile(`^(?:260|0)?(\d{9})$`)
	phoneNoise = strings.NewReplacer(" ", "", "-", "", "+", "", "(", "", ")", "")
)

// NormalizePhone turns the ways people write a Zambian number into Lipila's
// 260XXXXXXXXX. It returns "" when the number cannot be one.
func NormalizePhone(raw string) string {
	match := phoneRE.FindStringSubmatch(phoneNoise.Replace(raw))
	if match == nil {
		return ""
	}
	return "260" + match[1]
}
