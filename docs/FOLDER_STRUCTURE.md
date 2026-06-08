# Folder Structure

```
daily-travel-booking-system/
│
├── backend/                      # FastAPI backend
│   ├── app/
│   │   ├── main.py               # App factory, middleware, error handlers, meta routes
│   │   ├── api/
│   │   │   ├── deps.py           # Shared dependencies (auth, db session)
│   │   │   └── routes/           # HTTP endpoints
│   │   │       ├── auth.py       #   register / login / me / delete
│   │   │       ├── bookings.py   #   create booking / travel log
│   │   │       └── billing.py    #   fare estimate
│   │   ├── services/             # Business logic (framework-agnostic)
│   │   │   ├── account_service.py
│   │   │   ├── booking_service.py
│   │   │   └── billing_service.py
│   │   ├── schemas/              # Pydantic request/response models
│   │   ├── db/                   # SQLAlchemy engine, session, ORM models
│   │   └── core/                 # config, security (bcrypt/JWT), logging
│   ├── scripts/seed.py           # Seed demo data
│   ├── tests/                    # pytest suite (auth, bookings, billing)
│   ├── requirements.txt          # Runtime dependencies
│   ├── requirements-dev.txt      # + test/lint dependencies
│   ├── pyproject.toml            # Ruff & pytest configuration
│   └── .env.example              # Backend environment template
│
├── frontend/                     # React + TypeScript SPA
│   ├── public/                   # Static assets (favicon, manifest, robots, sitemap, OG image)
│   ├── src/
│   │   ├── main.tsx              # Entry: providers (Query, Theme, Auth, Router)
│   │   ├── App.tsx               # Routes + lazy-loaded pages
│   │   ├── index.css             # Tailwind layers + design tokens (light/dark)
│   │   ├── api/                  # Typed API client functions
│   │   ├── components/
│   │   │   ├── ui/               # Reusable primitives (Button, Input, Card, states…)
│   │   │   └── layout/           # Navbar, Footer, RootLayout
│   │   ├── context/              # Auth & Theme contexts + providers
│   │   ├── hooks/                # useAuth, useTheme, useBookings, useSeo
│   │   ├── lib/                  # api (axios), utils, storage, site config
│   │   ├── pages/                # Route pages (Home, Login, Dashboard, …)
│   │   └── types/                # Shared TypeScript types
│   ├── package.json
│   ├── vite.config.ts            # Vite config (alias, dev proxy, chunking)
│   ├── tailwind.config.js
│   ├── tsconfig*.json
│   ├── eslint.config.js
│   └── .env.example              # Frontend environment template
│
├── docs/                         # Documentation
│   ├── ARCHITECTURE.md
│   ├── FOLDER_STRUCTURE.md       # (this file)
│   ├── API.md
│   ├── DEPLOYMENT.md
│   ├── DEVELOPMENT.md
│   └── screenshots/              # README screenshots (add yours here)
│
├── legacy/                       # Original project, preserved for reference
│   ├── original-cli/             # The 4 original Python scripts
│   └── project-report/           # Original report (.docx) and presentation (.pptx)
│
├── .github/
│   ├── ISSUE_TEMPLATE/           # Bug report & feature request forms
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── workflows/ci.yml          # Lint, test, build & deployment-ready checks
│   └── dependabot.yml
│
├── README.md
├── LICENSE                       # MIT
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
└── .gitignore
```
