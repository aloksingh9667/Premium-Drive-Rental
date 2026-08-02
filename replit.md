# Luxora — Premium Self-Drive Car Rental Platform

## Project Overview

Luxora is a full-stack luxury self-drive car rental platform built with a React frontend and Express API backend. It targets a premium UX inspired by Porsche, Tesla, and Airbnb.

## Architecture

### Monorepo (pnpm workspace)
- `artifacts/luxora` — React 19 + Vite + Tailwind CSS v4 + shadcn/ui frontend
- `artifacts/api-server` — Express 5 REST API server
- `lib/db` — Drizzle ORM schema + PostgreSQL client
- `lib/api-spec` — OpenAPI specification (source of truth for API contracts)
- `lib/api-client-react` — Generated React Query hooks (from OpenAPI spec)
- `lib/api-zod` — Generated Zod schemas

### Key Tech
- **Frontend**: React 19, Vite 7, Tailwind CSS v4, shadcn/ui, TanStack Query, Wouter, Framer Motion
- **Backend**: Express 5, Drizzle ORM, PostgreSQL, Pino logging
- **DB**: Replit's built-in PostgreSQL (env: `DATABASE_URL`)

## Running the App

Both services start automatically via Replit workflows:
- **Frontend** (`artifacts/luxora: web`): Vite dev server on port 3000, served at `/`
- **API** (`artifacts/api-server: API Server`): Express on port 8080, served at `/api`

To rebuild the API after code changes:
```bash
cd artifacts/api-server && pnpm run build
```

To push DB schema changes:
```bash
cd lib/db && pnpm run push
```

To regenerate API client after OpenAPI spec changes:
```bash
pnpm run --filter @workspace/api-spec codegen
```

## Database

Uses Replit's built-in PostgreSQL. Schema managed with Drizzle Kit.

Key tables: `users`, `cars`, `bookings`, `wishlist`, `reviews`, `emergency_contacts`, `wallet_transactions`, `coupons`, `blog_posts`, `notifications`, `categories`, `brands`, `locations`

To seed cars, brands, categories, locations:
```bash
cd lib/db && pnpm run seed
```

To seed user data (user 1 + bookings + notifications + wallet transactions):
```bash
cd lib/db && pnpm run seed:user
```

**Default login:** `rahul@luxora.in` / `test123`

## Key Features

- Public: Homepage, Car browsing/filtering, Car detail, Blog, Offers
- Dashboard (authenticated layout):
  - Profile — edit personal info + documents + emergency contacts (persisted to DB)
  - My Bookings — booking history and management
  - Wishlist — API-backed, persists across sessions
  - Wallet — balance and transactions from DB
  - My Drive — active and past rentals
  - Notifications — with unread badge
  - Reviews, Coupons, Referrals, Support, Settings

## User Preferences

- Keep the existing pnpm monorepo structure
- Do not restructure or migrate the stack
- Mobile-first responsive design for all dashboard pages
