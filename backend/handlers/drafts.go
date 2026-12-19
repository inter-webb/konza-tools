package handlers

import (
	"context"
	"errors"
	"log"
	"strings"
	"unicode/utf8"

	"github.com/gofiber/fiber/v2"

	"github.com/thompsonmanda08/konza-tools/backend/services"
)

// maxAd is the longest job advert, in characters. The page has the same limit.
const maxAd = 6000

// Writer words a CV or a letter.
type Writer interface {
	Write(ctx context.Context, from services.Background) (services.Draft, error)
}

// Drafts answers with new wording for a CV or a letter. It stores and logs
// nothing that the user typed.
type Drafts struct {
	Writer Writer
}

func (d Drafts) Create(c *fiber.Ctx) error {
	var from services.Background
	if err := c.BodyParser(&from); err != nil || (from.Kind != "cv" && from.Kind != "letter") {
		return Fail(c, fiber.StatusBadRequest, "The request was not valid. Reload the page and try again.")
	}
	if strings.TrimSpace(from.Ad) == "" {
		return Fail(c, fiber.StatusBadRequest, "Paste the job advert first.")
	}
	if utf8.RuneCountInString(from.Ad) > maxAd {
		return Fail(c, fiber.StatusBadRequest, "The job advert is too long. Paste only the part about the job.")
	}
	if !hasFacts(from) {
		return Fail(c, fiber.StatusBadRequest, "Add your work, education or skills first.")
	}

	draft, err := d.Writer.Write(c.UserContext(), from)
	switch {
	case err == nil:
		return c.JSON(draft)
	case errors.Is(err, services.ErrDeclined):
		return Fail(c, fiber.StatusUnprocessableEntity, "We cannot write from this text. Change it, or write it yourself.")
	}
	log.Printf("draft failed: %v", err)
	return Fail(c, fiber.StatusBadGateway, "Writing help is not available right now. Your own words are still here.")
}

// hasFacts stops the writer from being asked to make someone up.
func hasFacts(from services.Background) bool {
	facts := from.About + from.Skills + from.Letter
	for _, entry := range append(append([]services.Entry{}, from.Work...), from.Education...) {
		facts += entry.Title + entry.Details
	}
	return strings.TrimSpace(facts) != ""
}
