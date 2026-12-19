// Command backend is the Konza API. It keeps no state: no database, no users,
// no files. It exists only for work a browser cannot do, such as holding a
// payment provider's secret key.
package main

import (
	"log"
	"os"

	"github.com/thompsonmanda08/konza-tools/backend/config"
	"github.com/thompsonmanda08/konza-tools/backend/routes"
)

func main() {
	log.Fatal(run(os.Getenv, func(cfg config.Config) error {
		return routes.New(cfg).Listen(":" + cfg.Port)
	}))
}

// run loads the settings and serves until serve stops.
func run(getenv func(string) string, serve func(config.Config) error) error {
	cfg, err := config.Load(getenv)
	if err != nil {
		return err
	}
	if cfg.LipilaKey == "" {
		log.Print("payments are off: LIPILA_API_KEY and PRICE_ZMW are not set")
	}
	if cfg.AnthropicKey == "" {
		log.Print("writing help is off: ANTHROPIC_API_KEY is not set")
	}
	return serve(cfg)
}
