# Development Guide

## Prerequisites

- Python 3.11+
- Node.js 18+ and npm
- Git

## First-time setup

```bash
git clone https://github.com/aashishbharti04/daily-travel-booking-system.git
cd daily-travel-booking-system

# Backend
cd backend
python -m venv .venv
# Windows:  .venv\Scripts\Activate.ps1   |  macOS/Linux:  source .venv/bin/activate
pip install -r requirements-dev.txt
cp .env.example .env
python -m scripts.seed          # optional demo data
uvicorn app.main:app --reload   # http://localhost:8000

# Frontend (new terminal)
cd ../frontend
npm install
cp .env.example .env
npm run dev                     # http://localhost:5173
```

## Useful commands

### Backend

| Command | Description |
|---|---|
| `uvicorn app.main:app --reload` | Run the dev server with auto-reload |
| `pytest` | Run the test suite |
| `pytest --cov=app` | Run tests with coverage |
| `ruff check .` | Lint |
| `ruff check --fix .` | Lint and auto-fix |
| `python -m scripts.seed` | Seed a demo account + bookings |

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Vite dev server (HMR) |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript only, no emit |

## Conventions

- **Backend** — keep FastAPI imports out of `services/`; put business logic there so it stays unit-testable. Validate all input with Pydantic schemas. Never build SQL with string formatting — always use the ORM.
- **Frontend** — keep React context objects in `.ts` files and provider components in `.tsx` files (preserves Fast Refresh). Use the `@/` path alias. Compose UI from `components/ui` primitives. Use TanStack Query for server state, not `useEffect` fetching.
- **Styling** — use Tailwind utility classes and the semantic color tokens (`bg-background`, `text-foreground`, `border-border`, `text-primary`, …) so light/dark mode works automatically.
- **Commits** — small, focused commits; conventional-commit prefixes (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`) are appreciated.

## Adding a new API endpoint

1. Define request/response models in `backend/app/schemas/`.
2. Add business logic to a `services/` module (no FastAPI imports).
3. Add the route in `backend/app/api/routes/` and include its router in `app/main.py` (if new).
4. Write a test in `backend/tests/`.
5. Add a typed client function in `frontend/src/api/` and a hook if needed.

## Testing notes

Backend tests use an in-memory SQLite database via fixtures in
`backend/tests/conftest.py`, so they never touch your real database and run fast.
Run them before every push — CI runs the same checks.
