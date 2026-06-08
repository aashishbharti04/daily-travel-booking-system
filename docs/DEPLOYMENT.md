# Deployment Guide

The frontend and backend deploy independently. The frontend is static files; the
backend is a standard ASGI app.

## Production checklist

- [ ] Set a strong `SECRET_KEY` (`python -c "import secrets; print(secrets.token_urlsafe(48))"`).
- [ ] Set `ENVIRONMENT=production` and `DEBUG=false`.
- [ ] Set `CORS_ORIGINS` to your real frontend domain(s).
- [ ] Use a managed database (`DATABASE_URL`) for anything beyond a demo.
- [ ] Set `VITE_API_BASE_URL` to the deployed API URL when building the frontend.
- [ ] Serve everything over HTTPS.

## Backend

### Option A — Render / Railway / Fly.io

- **Build:** `pip install -r requirements.txt`
- **Start:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Add environment variables from `backend/.env.example`.

> For higher throughput, install `uvicorn[standard]` and run behind Gunicorn:
> `gunicorn app.main:app -k uvicorn.workers.UvicornWorker -w 4`.

### Option B — Docker

```dockerfile
# backend/Dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```bash
docker build -t dtbs-api ./backend
docker run -p 8000:8000 --env-file ./backend/.env dtbs-api
```

### Switching the database

The default is SQLite. To use PostgreSQL, install a driver and set the URL:

```bash
pip install "psycopg[binary]"
export DATABASE_URL="postgresql+psycopg://user:password@host:5432/dbname"
```

No code changes are required. For production schema management, consider adding
[Alembic](https://alembic.sqlalchemy.org/) migrations (the app currently creates
tables on startup, which is ideal for SQLite/demo use).

## Frontend

Build the static bundle:

```bash
cd frontend
VITE_API_BASE_URL="https://your-api.example.com/api/v1" npm run build
# output: frontend/dist
```

### Vercel / Netlify

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **SPA routing:** add a rewrite so all paths serve `index.html`:
  - *Vercel* (`vercel.json`): `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
  - *Netlify* (`_redirects`): `/*  /index.html  200`

### Any static host / Nginx

Serve `dist/` and add an SPA fallback:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## CORS

The backend only allows origins listed in `CORS_ORIGINS`. In production set this to
your exact frontend URL(s), comma-separated, e.g.
`CORS_ORIGINS=https://traveldaily.example.com`.
