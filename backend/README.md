# Backend — Daily Travel Booking System API

A secure, layered **FastAPI** service (routes → services → SQLAlchemy ORM) backing
the Daily Travel Booking System.

## Run locally

```bash
python -m venv .venv
# Windows: .venv\Scripts\Activate.ps1   |  macOS/Linux: source .venv/bin/activate
pip install -r requirements-dev.txt
cp .env.example .env            # Windows: copy .env.example .env
python -m scripts.seed          # optional demo data
uvicorn app.main:app --reload
```

API: http://localhost:8000 · Docs: http://localhost:8000/docs

## Test & lint

```bash
pytest
ruff check .
```

## Structure

```
app/
├── main.py        # App factory, middleware, error handlers
├── api/           # Routes + dependencies
├── services/      # Business logic (framework-agnostic)
├── schemas/       # Pydantic validation models
├── db/            # Engine, session, ORM models
└── core/          # Config, security (bcrypt/JWT), logging
```

See the [API reference](../docs/API.md) and [architecture docs](../docs/ARCHITECTURE.md) for details.
