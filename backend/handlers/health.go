// Package handlers holds the HTTP handlers, one file per feature.
package handlers

import "github.com/gofiber/fiber/v2"

// Health reports that the server is up.
func Health(c *fiber.Ctx) error {
	return c.JSON(fiber.Map{"status": "ok"})
}
