// Package config reads the server's settings from the environment.
package config

import (
	"errors"
	"fmt"
	"net/url"
	"regexp"
	"strconv"
	"strings"
)

// Lipila's two hosts. A live key only works on the live host, and a test key
// only on the sandbox.
const (
	LipilaLive    = "https://blz.lipila.io"
	LipilaSandbox = "https://api.lipila.dev"
)

type Config struct {
	Port string
	// WebOrigin is the only site whose pages may call this API from a browser.
	WebOrigin string
	// ProxyHeader names the header that holds the caller's IP address when the
	// API runs behind a proxy. Empty means callers connect directly.
	ProxyHeader string
	// LipilaKey and Price are both set or both empty. Empty means no payments.
	LipilaKey string
	LipilaURL string
	// Price of one use in kwacha, such as "5" or "2.50".
	Price string
	// AnthropicKey turns on writing help in the CV tool. Empty means none.
	AnthropicKey string
}

var priceRE = regexp.MustCompile(`^(0|[1-9]\d{0,3})(\.\d{1,2})?$`)

// Load reads settings through getenv, normally os.Getenv.
func Load(getenv func(string) string) (Config, error) {
	get := func(name, fallback string) string {
		if value := strings.TrimSpace(getenv(name)); value != "" {
			return value
		}
		return fallback
	}
	cfg := Config{
		Port:        get("APP_PORT", "8080"),
		WebOrigin:   get("WEB_ORIGIN", "http://localhost:3000"),
		ProxyHeader: get("PROXY_HEADER", ""),
		LipilaKey:   get("LIPILA_API_KEY", ""),
		LipilaURL:   get("LIPILA_BASE_URL", LipilaSandbox),
		Price:       get("PRICE_ZMW", ""),

		AnthropicKey: get("ANTHROPIC_API_KEY", ""),
	}

	if n, err := strconv.Atoi(cfg.Port); err != nil || n < 1 || n > 65535 {
		return Config{}, fmt.Errorf("APP_PORT must be a port number, got %q", cfg.Port)
	}
	if u, err := url.Parse(cfg.WebOrigin); err != nil || u.Host == "" || cfg.WebOrigin != u.Scheme+"://"+u.Host {
		return Config{}, fmt.Errorf("WEB_ORIGIN must look like https://example.com, got %q", cfg.WebOrigin)
	}
	if cfg.LipilaURL != LipilaLive && cfg.LipilaURL != LipilaSandbox {
		return Config{}, fmt.Errorf("LIPILA_BASE_URL must be %s or %s", LipilaLive, LipilaSandbox)
	}
	if (cfg.LipilaKey == "") != (cfg.Price == "") {
		return Config{}, errors.New("set both LIPILA_API_KEY and PRICE_ZMW, or neither")
	}
	if cfg.Price != "" && (!priceRE.MatchString(cfg.Price) || strings.Trim(cfg.Price, "0.") == "") {
		return Config{}, fmt.Errorf("PRICE_ZMW must be an amount such as 5 or 2.50, got %q", cfg.Price)
	}
	return cfg, nil
}
