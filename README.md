# Konza

Pay-per-use tools for Zambia. Sort it. Pay only when you use it.

## Setup

Requires Node 20.9+ and [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Set `AUTH_SECRET` (at least 32 characters) in `.env.local`. `docker compose up` reads it from the environment or a `.env` file.

## Scripts

- `bun run dev`: development server
- `bun run build`: production build
- `bun run lint`: ESLint
- `bun run type-check`: TypeScript
- `bun run format`: Prettier

## Stack

Next.js 16, React 19, TypeScript 6, Tailwind CSS 4 and HeroUI 3.

Theme colors live in `src/app/globals.css`.
