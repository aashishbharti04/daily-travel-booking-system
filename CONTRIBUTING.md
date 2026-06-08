# Contributing to Daily Travel Booking System

First off — thank you for taking the time to contribute! 🎉 This project is open
source and built for learning, so contributions of all sizes are welcome.

## Ways to contribute

- 🐛 Report bugs via [issues](https://github.com/aashishbharti04/daily-travel-booking-system/issues/new/choose)
- 💡 Suggest features or improvements
- 📖 Improve documentation
- 🧑‍💻 Submit pull requests for fixes or features

## Development setup

See the [Development Guide](docs/DEVELOPMENT.md) for full instructions. In short:

```bash
# Backend
cd backend && python -m venv .venv
# activate it, then:
pip install -r requirements-dev.txt && cp .env.example .env
uvicorn app.main:app --reload

# Frontend
cd frontend && npm install && cp .env.example .env && npm run dev
```

## Pull request process

1. **Fork** the repository and create a branch from `main`:
   `git checkout -b feat/short-description`
2. **Make your change** with clear, focused commits.
3. **Run the checks locally** before pushing:
   ```bash
   # backend
   cd backend && ruff check . && pytest
   # frontend
   cd frontend && npm run lint && npm run typecheck && npm run build
   ```
4. **Open a pull request** against `main`, fill in the template, and link any related issue.
5. Ensure **CI is green**. A maintainer will review and merge.

## Branch & commit conventions

- Branches: `feat/...`, `fix/...`, `docs/...`, `refactor/...`, `test/...`, `chore/...`
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/) where possible:
  - `feat: add fare history chart`
  - `fix: prevent duplicate booking on double submit`
  - `docs: clarify deployment env vars`

## Code style

- **Backend** — formatted/linted by [Ruff](https://docs.astral.sh/ruff/). Keep business logic in `services/`, validate input with Pydantic, use the ORM (never string-built SQL).
- **Frontend** — TypeScript strict mode, ESLint, Tailwind utility classes with semantic tokens. Keep components small and reusable; use the `@/` import alias.

## Reporting security issues

Please **do not** open public issues for security vulnerabilities. See
[SECURITY.md](SECURITY.md) for responsible disclosure.

## Code of Conduct

By participating, you agree to uphold our [Code of Conduct](CODE_OF_CONDUCT.md).
