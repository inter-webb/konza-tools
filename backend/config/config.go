// Package config reads the server's settings from the environment.
package config

import (
	"fmt"
	"strconv"
)

type Config struct {
	Port string
}

// Load reads settings through getenv, normally os.Getenv.
func Load(getenv func(string) string) (Config, error) {
	port := getenv("APP_PORT")
	if port == "" {
		port = "8080"
	}
	if n, err := strconv.Atoi(port); err != nil || n < 1 || n > 65535 {
		return Config{}, fmt.Errorf("APP_PORT must be a port number, got %q", port)
	}
	return Config{Port: port}, nil
}
