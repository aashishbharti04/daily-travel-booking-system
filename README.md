<div align="center">

<img src="frontend/public/og-image.svg" alt="Daily Travel Booking System" width="100%" />

# 🚌 Daily Travel Booking System

**Book daily rides, choose your driver, estimate fares instantly, and keep a tidy travel log.**

A modern, full-stack reimagining of a classic console booking app — rebuilt as a secure **FastAPI** backend and a polished **React + TypeScript** frontend, while preserving every original feature.

[![CI](https://github.com/aashishbharti04/daily-travel-booking-system/actions/workflows/ci.yml/badge.svg)](https://github.com/aashishbharti04/daily-travel-booking-system/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Features](#-features) · [Screenshots](#-screenshots) · [Quick Start](#-quick-start) · [Configuration](#-configuration) · [Deployment](#-deployment) · [Contributing](#-contributing) · [FAQ](#-faq)

</div>

---

## 📖 Project Overview

The **Daily Travel Booking System** started life as a Class-XII Python + MySQL console project. This repository transforms it into a **production-ready, open-source web application** without losing any of the original functionality.

| | Original | This project |
|---|---|---|
| Interface | Console (CLI) | Responsive web app (light/dark) |
| Backend | Procedural script | Layered **FastAPI** REST API |
| Database | MySQL (hardcoded creds) | **SQLite** by default, swappable to Postgres/MySQL |
| Auth | Plain-text numeric passwords | **bcrypt** hashing + **JWT** tokens |
| Queries | String concatenation (SQL-injectable) | Parameterized **SQLAlchemy** ORM |
| Tests | None | **pytest** suite (backend) + typecheck/lint (frontend) |

Everything the original could do — create/delete accounts, log in, book a ride with driver preferences and urgency, estimate a fare, and view a travel log — still works here, just safer and nicer.

## ✨ Features

- 🔐 **Secure authentication** — register & log in with phone number + password (bcrypt-hashed, JWT sessions).
- 🚕 **Ride booking** — origin, destination, departure time, driver preference (any/male/female) and an urgent flag.
- 🧮 **Instant fare estimator** — transparent distance-based pricing (public, no login required).
- 🗒️ **Travel log** — every booking saved and listed, newest first.
- 🗑️ **Account management** — delete your account and all bookings (with confirmation).
- 🌗 **Dark & light mode** — system-aware, no flash of the wrong theme, manual toggle persisted.
- 📱 **Fully responsive** — designed mobile-first; great on phone, tablet and desktop.
- ♿ **Accessible** — semantic HTML, keyboard navigation, visible focus, ARIA, reduced-motion support, skip link.
- ⚡ **Fast** — route-level code splitting, lazy loading, vendor chunking; CSS-driven animations.
- 🔎 **SEO-ready** — per-page titles/descriptions, Open Graph & Twitter tags, JSON-LD, sitemap, robots, manifest.
- 🎛️ **Great states** — loading spinners, skeleton loaders, empty states and friendly error states everywhere.

## 🧱 Tech Stack

**Backend:** Python 3.11+, FastAPI, SQLAlchemy 2, Pydantic v2, SQLite, bcrypt, PyJWT, pytest, Ruff
**Frontend:** React 18, TypeScript 5, Vite, Tailwind CSS, TanStack Query, React Router, React Hook Form + Zod, lucide-react, sonner, ESLint

## 📸 Screenshots

> The screenshots below live in [`docs/screenshots/`](docs/screenshots/). To capture fresh ones, run the app (`npm run dev`) and save images into that folder using the filenames shown in [docs/screenshots/README.md](docs/screenshots/README.md).

| Landing (Dark) | Dashboard | Book a Ride |
|:--:|:--:|:--:|
| _home-dark.png_ | _dashboard.png_ | _book-a-ride.png_ |

| Travel Log | Fare Estimator | Landing (Light) |
|:--:|:--:|:--:|
| _travel-log.png_ | _fare-estimator.png_ | _home-light.png_ |

## 🏗️ Architecture

```
┌──────────────────────────┐         HTTPS / JSON          ┌──────────────────────────┐
│   React + TypeScript SPA  │  ───────────────────────────▶ │       FastAPI API         │
│  (Vite, Tailwind, Query)  │   Authorization: Bearer JWT    │  routes → services → ORM  │
│   /  /login  /book  ...    │ ◀───────────────────────────  │                           │
└──────────────────────────┘                                 └────────────┬─────────────┘
                                                                           │ SQLAlchemy
                                                                           ▼
                                                                   ┌───────────────┐
                                                                   │    SQLite     │
                                                                   │ (or Postgres) │
                                                                   └───────────────┘
```

Full details in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/FOLDER_STRUCTURE.md](docs/FOLDER_STRUCTURE.md).

## 🚀 Quick Start

### Prerequisites

- **Python 3.11+**
- **Node.js 18+** and npm
- **Git**

### 1. Clone

```bash
git clone https://github.com/aashishbharti04/daily-travel-booking-system.git
cd daily-travel-booking-system
```

### 2. Backend (FastAPI)

```bash
cd backend
python -m venv .venv

# Activate the virtual environment:
#   Windows (PowerShell):  .venv\Scripts\Activate.ps1
#   macOS/Linux:           source .venv/bin/activate

pip install -r requirements-dev.txt
copy .env.example .env        # macOS/Linux: cp .env.example .env

# (optional) seed a demo account + sample bookings
python -m scripts.seed

uvicorn app.main:app --reload
```

The API now runs at **http://localhost:8000** — interactive docs at **http://localhost:8000/docs**.

### 3. Frontend (React)

In a second terminal:

```bash
cd frontend
npm install
copy .env.example .env        # macOS/Linux: cp .env.example .env
npm run dev
```

The app runs at **http://localhost:5173** and proxies `/api` to the backend automatically.

> 💡 Seeded demo login → phone `9876543210`, password `demo1234`.

## 🎯 Usage Guide

1. **Create an account** (or use the demo credentials).
2. **Book a ride** — fill in pickup, destination, time, driver preference and urgency.
3. **View your travel log** — see all your bookings, newest first.
4. **Estimate a fare** — open the Fare Estimator (no login needed) and enter a distance.
5. **Toggle the theme** — use the sun/moon button in the navbar.
6. **Delete your account** — Dashboard → Danger Zone (irreversible).

## ⚙️ Configuration

All configuration is via environment variables — nothing is hardcoded. Copy each `.env.example` to `.env`.

### Backend (`backend/.env`)

| Variable | Default | Description |
|---|---|---|
| `SECRET_KEY` | _dev placeholder_ | **Change in production.** JWT signing key. Generate: `python -c "import secrets; print(secrets.token_urlsafe(48))"` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `1440` | JWT lifetime in minutes |
| `DATABASE_URL` | `sqlite:///./travel_booking.db` | SQLAlchemy URL (SQLite/Postgres/MySQL) |
| `CORS_ORIGINS` | `http://localhost:5173,...` | Comma-separated allowed frontend origins |
| `FARE_RATE_PER_KM` | `5.0` | Price per km used by the estimator |
| `ENVIRONMENT` / `DEBUG` | `development` / `false` | Runtime mode |

### Frontend (`frontend/.env`)

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `/api/v1` | API base. Keep `/api/v1` to use the dev proxy, or set a full URL in production |
| `VITE_APP_NAME` | `Daily Travel Booking System` | Display name |

## 🧪 Testing & Quality

```bash
# Backend — tests + lint
cd backend
pytest
ruff check .

# Frontend — typecheck, lint, production build
cd frontend
npm run typecheck
npm run lint
npm run build
```

## 📦 Deployment

The frontend builds to static files (`frontend/dist`) deployable to Vercel, Netlify, GitHub Pages or any static host. The backend is a standard ASGI app deployable to Render, Railway, Fly.io, Docker or a VPS. See the full guide in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## 🗂️ Project Structure

```
daily-travel-booking-system/
├── backend/        # FastAPI app (routes, services, models, tests)
├── frontend/       # React + TypeScript SPA (Vite + Tailwind)
├── docs/           # Architecture, API, deployment & dev guides
├── legacy/         # The original CLI scripts & project report (preserved)
└── .github/        # Issue/PR templates and CI workflows
```

A detailed breakdown is in [docs/FOLDER_STRUCTURE.md](docs/FOLDER_STRUCTURE.md).

## 🤝 Contributing

Contributions are welcome! Please read the [Contributing Guide](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md). In short: fork → branch → commit → open a PR with passing checks.

## ❓ FAQ

<details>
<summary><strong>Why was the database changed from MySQL to SQLite?</strong></summary>

SQLite is zero-config, so anyone can clone and run the project instantly. The code uses SQLAlchemy, so switching to PostgreSQL or MySQL is a one-line `DATABASE_URL` change — no code edits needed.
</details>

<details>
<summary><strong>Is the original CLI version still available?</strong></summary>

Yes — the original scripts are preserved untouched in [`legacy/`](legacy/) for reference. Every feature was carried over to the new app.
</details>

<details>
<summary><strong>Where are passwords stored?</strong></summary>

Only **bcrypt hashes** are stored — never plain text. The original numeric passwords are gone for good (in a good way).
</details>

<details>
<summary><strong>The frontend can't reach the backend?</strong></summary>

Make sure the backend is running on port 8000 and that `CORS_ORIGINS` includes your frontend origin. In development, keep `VITE_API_BASE_URL=/api/v1` so the Vite proxy handles it.
</details>

<details>
<summary><strong>How do I change the fare rate?</strong></summary>

Set `FARE_RATE_PER_KM` in `backend/.env`. It defaults to `5.0`, matching the original `distance × 5` rule.
</details>

## 📜 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for details.

## 👤 Author & Contact

**Aashish Bharti**

- 📧 Email: [aashish@marketdoctorsonline.com](mailto:aashish@marketdoctorsonline.com)
- 💼 LinkedIn: [aashana1012](https://in.linkedin.com/in/aashana1012)
- 🐙 GitHub: [@aashishbharti04](https://github.com/aashishbharti04)
- ▶️ YouTube: [@CodeWithAsur](https://www.youtube.com/@CodeWithAsur)
- 📸 Instagram: [@asurwave1012](https://www.instagram.com/asurwave1012?igsh=ZDBlY2NtczJ5cmMw)

## 🌍 Open Source Notice

This project is **open source** and available for **educational, learning, and community contributions**. If it helps you learn, consider giving it a ⭐ and sharing it.

<div align="center">

© 2026 Daily Travel Booking System. All rights reserved.

</div>
