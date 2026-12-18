package handlers

import (
	"context"
	"errors"
	"log"
	"regexp"

	"github.com/gofiber/fiber/v2"

	"github.com/thompsonmanda08/konza-tools/backend/services"
)

// Gateway is the payment provider.
type Gateway interface {
	Charge(ctx context.Context, reference, phone, amount string) error
	Status(ctx context.Context, reference string) (string, error)
}

// Payments starts and checks payments. It stores nothing: the payer's device
// keeps the reference and the provider keeps the record.
type Payments struct {
	Gateway Gateway
	Price   string
}

type chargeRequest struct {
	Reference string `json:"reference"`
	Phone     string `json:"phone"`
	Amount    string `json:"amount"`
}

// The browser makes the reference, so it can find the payment again when our
// answer is lost. The prefix keeps this API from looking up other apps'
// payments on the same Lipila account.
var referenceRE = regexp.MustCompile(`^konza-[0-9a-f]{32}$`)

// PhoneOf returns the normalized phone number of a charge request, or "".
func PhoneOf(c *fiber.Ctx) string {
	var body chargeRequest
	if c.BodyParser(&body) != nil {
		return ""
	}
	return services.NormalizePhone(body.Phone)
}

// GetPrice answers with the price of one use, in kwacha.
func (p Payments) GetPrice(c *fiber.Ctx) error {
	return c.JSON(fiber.Map{"amount": p.Price})
}

// Create sends a payment prompt to the payer's phone.
//
// 400, 429 and 503 with an "error" field mean that no prompt was sent. After
// 502 one may have been, so the caller must check the status.
func (p Payments) Create(c *fiber.Ctx) error {
	var body chargeRequest
	if err := c.BodyParser(&body); err != nil || !referenceRE.MatchString(body.Reference) {
		return Fail(c, fiber.StatusBadRequest, "The payment request was not valid. Reload the page and try again.")
	}
	phone := services.NormalizePhone(body.Phone)
	if phone == "" {
		return Fail(c, fiber.StatusBadRequest, "Enter a Zambian mobile number, such as 0971234567.")
	}
	if body.Amount != p.Price { // never charge a price the payer did not see
		return Fail(c, fiber.StatusBadRequest, "The price has changed to K"+p.Price+". Try again if you agree.")
	}

	err := p.Gateway.Charge(c.UserContext(), body.Reference, phone, p.Price)
	switch {
	case err == nil:
		return c.JSON(fiber.Map{"status": services.StatusPending})
	case errors.Is(err, services.ErrRejected):
		return Fail(c, fiber.StatusBadRequest, "This number cannot pay. Check it, or use another mobile money number.")
	case errors.Is(err, services.ErrUnavailable):
		log.Printf("payment not started: %v", err)
		return Fail(c, fiber.StatusServiceUnavailable, "Payment is not available right now. Try again later.")
	}
	log.Printf("payment start unclear: %v", err)
	return Fail(c, fiber.StatusBadGateway, "We could not confirm that the payment started.")
}

// Status answers with paid, pending, failed or not_found.
func (p Payments) Status(c *fiber.Ctx) error {
	reference := c.Params("reference")
	if !referenceRE.MatchString(reference) {
		return Fail(c, fiber.StatusBadRequest, "The payment reference is not valid.")
	}
	status, err := p.Gateway.Status(c.UserContext(), reference)
	if err != nil {
		log.Printf("payment check failed: %v", err)
		return Fail(c, fiber.StatusBadGateway, "We could not check the payment.")
	}
	return c.JSON(fiber.Map{"status": status})
}

// Fail answers with an error the page can show.
func Fail(c *fiber.Ctx, status int, message string) error {
	return c.Status(status).JSON(fiber.Map{"error": message})
}
