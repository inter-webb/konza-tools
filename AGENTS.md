# Konza: agent instructions

Read `docs/TOOLS.md` for status and `docs/development/00-conventions.md` before adding a tool. Read
`docs/brand/design-system/README.md` before you add or change a screen. A new color also needs a row
in `tokens.json` beside it; `pnpm atlas --check` in `frontend/web` tests its contrast.

## Product rules

1. **Phones first.** Design and check every screen at 360px wide before desktop. Assume a cheap
   phone, little memory and costly data.
2. **Keep nothing.** No accounts, no database, no analytics on file contents. Work in memory. If the
   user leaves the page, the data is gone.
3. **`localStorage` is the limit,** and only for small things that save the user retyping, such as
   their business name on an invoice, or the random reference of a payment they have not used yet.
   Never files, phone numbers or other payment details.
4. **No backend unless the browser cannot do the job.** User files never go to the server for a
   browser tool.
5. **Never fake a result.** A tool stays `building` in `registry.ts`, and unlinked, until it really
   works.
6. **Native first.** Use a part from `src/components/`, then a native element. Use a HeroUI
   component only when native falls short, and load it only in the tool that needs it. Add no other
   component library.

## Layout

| Path                                 | What it is                                     |
| ------------------------------------ | ---------------------------------------------- |
| `frontend/web/src/tools/registry.ts` | The one list of tools                          |
| `frontend/web/src/tools/<id>/`       | Everything that belongs to one tool            |
| `frontend/web/src/app/(tools)/<id>/` | The tool's page; only renders the tool         |
| `frontend/web/src/components/`       | Shared UI. Look here before making a component |
| `backend/`                           | Stateless Go (Fiber) API                       |

`image-compress` is the reference tool. Copy its shape.

## Checks

- `pnpm lint`, `pnpm type-check`, `pnpm build` from the root.
- One test file: `cd frontend/web && pnpm vitest run src/__tests__/tools/registry.test.ts`
- One Go package: `cd backend && go test ./routes`
- Coverage must stay at 85% or more in both apps. CI enforces it.

## Git

Conventional commits: `feat(scope):`, `fix(scope):`, `docs(scope):`. This repository is public: no
secrets, prices or business plans.
