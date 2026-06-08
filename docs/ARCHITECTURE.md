# Architecture

This document explains how the Daily Travel Booking System is structured and why.

## High-level overview

The system is split into two independently deployable applications:

- **`frontend/`** — a React + TypeScript single-page application (SPA) built with Vite. It owns all UI, routing, theming and client-side state.
- **`backend/`** — a FastAPI service exposing a versioned REST API (`/api/v1`). It owns business rules, persistence and authentication.

They communicate over HTTP with JSON payloads. The browser authenticates using a **JWT bearer token** sent in the `Authorization` header.

```
Browser (SPA)  ──fetch /api/v1/* (Bearer JWT)──▶  FastAPI  ──SQLAlchemy──▶  SQLite / Postgres / MySQL
```

## Backend layering

The backend follows a clean, testable layering so that HTTP concerns, business logic and persistence stay separate:

```
app/
├── api/routes/     # HTTP layer — request/response, status codes, dependencies
├── services/       # Business logic — no FastAPI imports, pure & unit-testable
├── db/             # Persistence — SQLAlchemy engine, models, session
├── schemas/        # Pydantic models — validation & serialization contracts
└── core/           # Cross-cutting — config, security (hashing/JWT), logging
```

**Request flow** (e.g. creating a booking):

1. `api/routes/bookings.py` receives the request; FastAPI validates the body against `schemas/booking.py`.
2. The `get_current_account` dependency (`api/deps.py`) decodes the JWT and loads the account.
3. The route calls `services/booking_service.py`, which performs the work via the ORM.
4. The ORM model is serialized back through a Pydantic schema and returned as JSON.

Because services never import FastAPI, they can be tested directly, and the HTTP layer stays thin.

## Authentication flow

1. **Register / Login** → the API verifies credentials and returns a signed JWT (`sub` = account id) plus the account profile.
2. The SPA stores the token and attaches it to every request via an Axios interceptor.
3. Protected endpoints depend on `get_current_account`, which validates the token and resolves the account, returning `401` otherwise.
4. On load, the SPA validates a stored token by calling `GET /auth/me`; invalid tokens are cleared.

Passwords are hashed with **bcrypt**. Tokens are signed with **HS256** using `SECRET_KEY`.

## Data model

```
Account 1 ──────< Bookings
  id (PK)            id (PK)
  phone_number (uniq) account_id (FK → Account.id, ON DELETE CASCADE)
  name               origin / destination
  hashed_password    depart_time
  created_at         driver_preference / urgent
                     distance_km / fare (nullable)
                     created_at
```

Deleting an account cascades to its bookings. Phone numbers are stored as **strings** (preserving leading zeros and `+` prefixes), and timestamps are real `DateTime` columns — both improvements over the original schema.

## Frontend architecture

- **Routing** — `react-router-dom` with a `RootLayout` (navbar + footer) and route-level code splitting via `React.lazy`.
- **Server state** — `@tanstack/react-query` handles fetching, caching, loading and error states for bookings.
- **Client state** — React Context for `auth` and `theme` (provider components separated from context objects for Fast Refresh).
- **Forms** — `react-hook-form` + `zod` for typed, validated forms.
- **Design system** — Tailwind CSS with semantic HSL CSS variables, enabling instant light/dark theming by toggling a single `.dark` class.

## Key design decisions

| Decision | Rationale |
|---|---|
| FastAPI over the original procedural script | Async, typed, auto-generated OpenAPI docs, dependency injection |
| SQLite default via SQLAlchemy | Zero-config for contributors; trivially swappable to Postgres/MySQL |
| JWT in `localStorage` | Simple SPA auth; trade-offs documented in [SECURITY.md](../SECURITY.md) |
| CSS/Tailwind animations over a JS animation lib | Smaller bundle, better Lighthouse, honors `prefers-reduced-motion` |
| Dependency-free SEO hook | Works on any React version; avoids unmaintained helmet libraries |
