# Konza

A toolbox for everyday jobs, made for phones first. Sort it. Pay only when you use it.

- **No accounts.** Open a tool, use it, go.
- **Nothing is kept.** Files are handled in the browser's memory and are gone when the page closes.
- **No server unless a job needs one.**

Which tools work today, and how far the rest are: [docs/TOOLS.md](docs/TOOLS.md).

## Run it

Needs Node 24.15+ and pnpm 12. The backend also needs Go 1.27+.

```bash
pnpm install
pnpm dev                    # web app on http://localhost:3000

cd backend && go run .      # API on http://localhost:8080; only payments need it
```

Payments are off by default, and downloads are then free. To turn them on, set the values in
`backend/.env.example` in the API's environment, and `NEXT_PUBLIC_API_URL` in
`frontend/web/.env.local`. The API does not read `.env` files itself.

## Check it

```bash
pnpm lint
pnpm type-check
pnpm build
pnpm test:coverage          # fails under 85%

cd backend
go test ./... -coverpkg=./... -coverprofile=coverage.out
bash ../tools/check-go-coverage.sh 85
```

## Layout

```
konza/
├── frontend/web/src/
│   ├── tools/            one folder per tool, plus registry.ts, the list of all tools
│   ├── app/(tools)/      one page per tool
│   ├── components/       shared UI: ui/, layout/, tools/
│   ├── lib/              shared helpers
│   └── __tests__/        all tests
├── backend/              stateless Go API: config/, handlers/, routes/, services/
├── docs/                 tool checklist, architecture, conventions
└── tools/                repo scripts (not the user-facing tools)
```

## Docs

- [Tool checklist](docs/TOOLS.md)
- [How the system works](docs/architecture/00-system.md)
- [Conventions and adding a tool](docs/development/00-conventions.md)
- [Handoff](HANDOFF.md)
