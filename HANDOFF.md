# Handoff: 2026-12-18

Start here in a new session, then read `AGENTS.md` and `docs/TOOLS.md`.

## The goal

A toolbox for everyday jobs, for phone users first. Pay and use. No accounts, no stored data: memory
first, `localStorage` at most, a server only when the browser cannot do the job. Finish the tools
that need no server before anything else. Keep test coverage at 85% or more in both apps.

## Where things stand

- The app moved here from `D:\dev\web\webbx-ai`, with its git history and the same GitHub remote.
  Work only in this folder; the old one is a backup.
- Layout follows edusync: `backend/`, `frontend/web/`, `docs/`, `tools/`, pnpm and Turborepo. One
  addition: `src/tools/<id>/` keeps each tool in its own folder.
- **Image Compress works.** It is the reference tool to copy. The other 13 are placeholders or not
  started.
- The Go API runs but only answers `GET /health`.

## Removed on purpose

All of it is still in git history at `da929d6`.

- Login, register, password pages, sessions and the API client: there are no accounts now.
- PostgreSQL was planned and dropped: there is nothing to store.
- Privacy and terms pages: they were written for another company.
- Support form: it showed "sent" but never sent anything.
- The "AI" chat: it only matched keywords and promised things the tools did not do. It is now a
  small tool finder.
- The bundled font, to save users' data; the old Docker files, which described another deployment.

## Checked

Type check, lint, production build, 40 web tests and the Go tests pass. The main screens were viewed
at 360px.

## Not checked

- **The 85% gates have not been run yet.** They are set up in `vitest.config.ts` and CI. Run
  `pnpm test:coverage` and the Go coverage command in `README.md`. The web gate leaves out the four
  placeholder tools.
- CI has never run.
- Image Compress with real photos on a real phone. Its tests replace the browser's image functions.

## Next

1. Run both coverage gates.
2. Build PDF Merge, then Split, then images to PDF; they can share one PDF library. Choose one that
   is still maintained.
3. Continue down the list in `docs/TOOLS.md`.

## Waiting on the owner

- Payment: which provider, and what happens if the phone drops the page during payment
  (`docs/architecture/00-system.md`).
- The product document still describes a prepaid wallet with accounts. Pay and use replaces that.
- A support contact, and real privacy and terms text.

## Local notes

- Port 8080 is often taken on this machine. Use `APP_PORT=8090 go run .`
- `make` is not installed, so commands are pnpm scripts and plain Go.
