# AGENTS.md

## Cursor Cloud specific instructions

### Overview

QuantEdge v2 is a self-contained Next.js 15 (App Router) trading terminal with mock data. There are **no external service dependencies** — no database, no Docker, no environment variables required.

### Running the application

- `npm run dev` starts the only required service (Next.js dev server on port 3000).
- All API routes (`/api/market/*`, `/api/news`, `/api/watchlists`, `/api/auth`) serve mock data from `lib/mock-data.ts`.
- Authentication is mocked — any email/password combination works via `POST /api/auth`.
- Watchlist CRUD uses an in-memory `globalThis.__watchlists` store (resets on server restart).

### Lint / Build / Test

- `npm run lint` — ESLint via Next.js (zero warnings/errors expected).
- `npm run build` — full production build including TypeScript type checking.
- There is no automated test suite (`npm test` is not configured).

### Notes

- The README references `cp .env.local.example .env.local` but no `.env.local.example` file exists; this step can be skipped.
- The root `/` route redirects (307) to `/dashboard` when authenticated or `/login` when not.
