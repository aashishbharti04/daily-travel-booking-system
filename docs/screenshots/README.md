# Screenshots

Drop screenshots here to populate the **Screenshots** section of the main
[README](../../README.md). Use these exact filenames so the README picks them up:

| Filename | Page | Suggested viewport |
|---|---|---|
| `home-dark.png` | Landing page (dark mode) | 1280×800 |
| `home-light.png` | Landing page (light mode) | 1280×800 |
| `dashboard.png` | Dashboard | 1280×800 |
| `book-a-ride.png` | Book a Ride form | 1280×800 |
| `travel-log.png` | Travel Log | 1280×800 |
| `fare-estimator.png` | Fare Estimator | 1280×800 |

## How to capture

1. Run the app locally: `npm run dev` (frontend) and `uvicorn app.main:app --reload` (backend).
2. Seed demo data: `python -m scripts.seed` (login: `9876543210` / `demo1234`).
3. Use your browser's screenshot tool (or DevTools device toolbar) to capture each page.
4. Save the PNGs into this folder with the filenames above.

Tip: capture both light and dark variants using the theme toggle in the navbar.
