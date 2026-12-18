package main

import (
	"errors"
	"testing"

	"github.com/thompsonmanda08/konza-tools/backend/config"
)

func TestRunServesWithTheLoadedSettings(t *testing.T) {
	stopped := errors.New("stopped")
	var got config.Config
	err := run(
		func(name string) string { return map[string]string{"APP_PORT": "9000"}[name] },
		func(cfg config.Config) error { got = cfg; return stopped },
	)
	if got.Port != "9000" || !errors.Is(err, stopped) {
		t.Errorf("port = %q, err = %v", got.Port, err)
	}
}

func TestRunRefusesBadSettings(t *testing.T) {
	err := run(
		func(string) string { return "abc" },
		func(config.Config) error { t.Error("must not serve"); return nil },
	)
	if err == nil {
		t.Error("want an error for a bad port")
	}
}
