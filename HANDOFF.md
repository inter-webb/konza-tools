# Handoff: 2026-12-18

Open `D:\dev\fullstack\konza` in a new session and say "read HANDOFF.md and continue". Then read
`AGENTS.md` and `docs/TOOLS.md`.

## The goal

A toolbox for everyday jobs, for phone users first. Pay and use. No accounts, no stored data: memory
first, `localStorage` at most, a server only when the browser cannot do the job. Finish the tools
that need no server before anything else. Keep test coverage at 85% or more in both apps.

## Where things stand

- The app moved here from `D:\dev\web\webbx-ai`, with its git history and the same GitHub remote.
  Work only in this folder; the old one is a backup.
- **Seven tools work:** Image Compress, Image Resize, Image Convert, PDF Merge, PDF Split, Images to
  PDF, and Invoices, quotes and receipts. Background Removal and PDF Compress are still
  placeholders; the other five are not started.
- **Payment is built** with Lipila, mobile money only. How it works, and what was decided:
  `docs/architecture/00-system.md`. It is off until the settings are given.
- **Draft terms and privacy pages** are at `/terms` and `/privacy`. What to review:
  `docs/legal-review.md`.
- Contact: support@inter-webb.com, in the menu, on both legal pages and beside a stuck payment.

## Removed on purpose

All of it is still in git history at `da929d6`: login and accounts, the PostgreSQL plan, another
company's legal pages, a support form that never sent anything, the keyword "AI" chat, the bundled
font and old Docker files.

## Not checked

- **A real payment.** On 2026-12-18 the API reached live Lipila: the key, a status check and a
  refused number worked. No prompt has been sent yet. Try one small payment on each network.
- The tools with real files on a real, cheap phone.

## Next

1. CV and cover letter: a form, a few templates and a PDF.
2. Continue down the list in `docs/TOOLS.md`.

## Waiting on the owner

- A Lipila key for Konza and the price of one use. Both go in the API's environment, never in this
  public repository.
- Where the site and the API will be hosted. The API needs `PROXY_HEADER` if it is behind a proxy.
- The legal review, and ZRA's answer on plain invoices.
- The product document still describes a prepaid wallet with accounts. Pay and use replaces that.

## Local notes

- Port 8080 is often taken on this machine. Use `APP_PORT=8090 go run .`
- `make` is not installed, so commands are pnpm scripts and plain Go.
