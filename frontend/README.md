# Frontend — Daily Travel Booking System

A modern **React + TypeScript** single-page app built with **Vite** and **Tailwind CSS**,
featuring light/dark mode, accessible components, and route-level code splitting.

## Run locally

```bash
npm install
cp .env.example .env             # Windows: copy .env.example .env
npm run dev                      # http://localhost:5173
```

The dev server proxies `/api` to the backend at `http://localhost:8000`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server (HMR) |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check without emitting |

## Tech

React 18 · TypeScript 5 · Vite · Tailwind CSS · TanStack Query · React Router ·
React Hook Form + Zod · lucide-react · sonner

See [architecture docs](../docs/ARCHITECTURE.md) and [folder structure](../docs/FOLDER_STRUCTURE.md) for details.
