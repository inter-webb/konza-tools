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
	log.Fatal(run(os.Getenv, routes.New().Listen))
}

// run loads the settings and serves until listen stops.
func run(getenv func(string) string, listen func(addr string) error) error {
	cfg, err := config.Load(getenv)
	if err != nil {
		return err
	}
	return listen(":" + cfg.Port)
}
