# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-06-08

The original console application was transformed into a production-ready,
open-source full-stack web application. **All original features are preserved.**

### Added
- **FastAPI backend** with a clean routes → services → ORM architecture.
- **React + TypeScript frontend** (Vite + Tailwind CSS) with light/dark mode.
- JWT authentication with bcrypt-hashed passwords.
- REST endpoints: register, login, profile, delete account, create booking, travel log, fare estimate.
- SQLite database via SQLAlchemy (swappable to PostgreSQL/MySQL through `DATABASE_URL`).
- Input validation everywhere (Pydantic on the backend, Zod on the frontend).
- Loading, skeleton, empty and error states across the UI.
- Accessibility: semantic HTML, ARIA, keyboard support, visible focus, reduced-motion, skip link.
- SEO: per-page meta, Open Graph/Twitter tags, JSON-LD, sitemap, robots, web manifest.
- Performance: route-level code splitting, lazy loading and vendor chunking.
- Backend test suite (pytest) and frontend typecheck/lint/build checks.
- Full documentation set (`README`, architecture, folder structure, API, deployment, development).
- Open-source scaffolding: MIT license, contributing guide, code of conduct, security policy, issue/PR templates and CI workflows.
- Professional footer with author contact and social links.

### Changed
- Phone numbers stored as strings (preserving leading zeros / international formats) instead of integers.
- Timestamps stored as real `DateTime` columns instead of free-text strings.
- Fare rate is now configurable (`FARE_RATE_PER_KM`) instead of a hardcoded `× 5`.

### Security
- Eliminated SQL injection by replacing string-concatenated queries with the parameterized SQLAlchemy ORM.
- Removed hardcoded database credentials; all configuration moved to environment variables.
- Replaced plain-text numeric passwords with bcrypt hashes.
- Added baseline security headers and configurable CORS.

### Fixed
- Corrected broken boolean logic in the original menu handling (`if choice != 1 and 2 and 3`).
- Fixed `conn.autocommit == True` (a no-op comparison) and `conn.is_connected` (missing call) bugs.
- Trimmed stray whitespace previously saved around names and destinations.

### Preserved
- The original CLI scripts and project report are kept under [`legacy/`](legacy/) for reference.
