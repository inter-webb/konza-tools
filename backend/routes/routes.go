// Package routes builds the HTTP app and registers every route.
package routes

import (
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/recover"

	"github.com/thompsonmanda08/konza-tools/backend/handlers"
)

func New() *fiber.App {
	app := fiber.New(fiber.Config{
		AppName:      "konza",
		BodyLimit:    64 * 1024, // user files never come here
		ReadTimeout:  10 * time.Second,
		WriteTimeout: 30 * time.Second,
	})
	app.Use(recover.New())

	app.Get("/health", handlers.Health)

	return app
}
