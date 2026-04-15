# QuantEdge v2

Chart-first trading terminal built with Next.js 15, TypeScript, Tailwind CSS, Zustand, TanStack Query, and TradingView Lightweight Charts.

## Getting Started

1. Copy environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```

## Implemented Architecture

- 4-zone terminal layout:
  - Top Bar
  - Left Sidebar
  - Center Workspace
  - Right Rail
- App route groups:
  - `(auth)` login/register
  - `(app)` dashboard, markets, asset detail, watchlists, portfolio, journal, settings
- Mock API routes for market, news, watchlists, and auth
- Zustand stores for user, watchlists, UI, and filters
- React Query provider and hooks
- TradingView Lightweight Charts integration (candlestick + volume)

## Key Pages

- `/dashboard`
- `/markets`
- `/asset/[symbol]`
- `/watchlists`
- `/portfolio`
- `/journal`

## Notes

- Market and news APIs are mock data powered for MVP iteration.
- Watchlist API uses in-memory storage in this Phase 1 build.
