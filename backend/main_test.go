package main

import (
	"errors"
	"testing"
)

func TestRunListensOnConfiguredPort(t *testing.T) {
	stopped := errors.New("stopped")
	var addr string
	err := run(
		func(string) string { return "9000" },
		func(a string) error { addr = a; return stopped },
	)
	if addr != ":9000" || !errors.Is(err, stopped) {
		t.Errorf("addr = %q, err = %v", addr, err)
	}
}

func TestRunRefusesBadSettings(t *testing.T) {
	err := run(
		func(string) string { return "abc" },
		func(string) error { t.Error("must not listen"); return nil },
	)
	if err == nil {
		t.Error("want an error for a bad port")
	}
}
