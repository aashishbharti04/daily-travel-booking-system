# Security Policy

## Supported versions

| Version | Supported |
|---------|-----------|
| 1.x     | ✅        |

## Reporting a vulnerability

If you discover a security vulnerability, please **do not open a public issue**.
Instead, email **aashish@marketdoctorsonline.com** with:

- a description of the issue and its impact,
- steps to reproduce (a proof of concept if possible),
- any suggested remediation.

You can expect an acknowledgement within a few days. Please allow reasonable time
for a fix before any public disclosure.

## Security measures in this project

- **Passwords** are hashed with **bcrypt**; plain text is never stored.
- **Authentication** uses signed **JWT** access tokens (HS256) with expiry.
- **SQL injection** is prevented by using the parameterized SQLAlchemy ORM — no
  string-built queries.
- **Input validation** is enforced server-side with Pydantic and client-side with Zod.
- **Secrets** (DB URL, signing key) come from environment variables and are never
  committed; `.env` files are git-ignored.
- **CORS** is restricted to configured origins.
- **Security headers** (`X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`) are sent on every response.
- **XSS** is mitigated by React's default output escaping; the app avoids
  `dangerouslySetInnerHTML` except for static, app-controlled JSON-LD.

## Known trade-offs

- The SPA stores its JWT in `localStorage` for simplicity. This is convenient but
  readable by JavaScript, so it is vulnerable to XSS-based token theft. For a
  higher-security deployment, consider serving the token in an **HttpOnly,
  Secure, SameSite** cookie and adding CSRF protection.
- Rate limiting is **not** built in. For production, add a reverse-proxy or
  middleware rate limiter (e.g. on the login endpoint) to deter brute force.

## Hardening checklist for production

- [ ] Set a strong, unique `SECRET_KEY`.
- [ ] Run behind HTTPS only.
- [ ] Restrict `CORS_ORIGINS` to your real domain(s).
- [ ] Use a managed database with least-privilege credentials.
- [ ] Add rate limiting and request logging/monitoring.
