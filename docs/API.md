# API Reference

Base URL: `http://localhost:8000/api/v1`
Interactive docs (Swagger UI): `http://localhost:8000/docs` · ReDoc: `http://localhost:8000/redoc`

All request and response bodies are JSON. Authenticated endpoints require an
`Authorization: Bearer <access_token>` header.

## Authentication

### `POST /auth/register`

Create an account and receive an access token (auto-login).

**Request**

```json
{ "phone_number": "9876543210", "name": "Ada Lovelace", "password": "str0ngpass" }
```

**Response `201`**

```json
{
  "access_token": "eyJhbGciOi...",
  "token_type": "bearer",
  "account": { "id": 1, "phone_number": "9876543210", "name": "Ada Lovelace", "created_at": "2026-06-08T10:00:00Z" }
}
```

| Code | Meaning |
|---|---|
| `409` | Phone number already registered |
| `422` | Validation error (invalid phone / short password / short name) |

### `POST /auth/login`

```json
{ "phone_number": "9876543210", "password": "str0ngpass" }
```

Returns the same `Token` shape as register. `401` on invalid credentials.

### `GET /auth/me` 🔒

Returns the authenticated account profile.

```json
{ "id": 1, "phone_number": "9876543210", "name": "Ada Lovelace", "created_at": "2026-06-08T10:00:00Z" }
```

### `DELETE /auth/me` 🔒

Deletes the authenticated account and all its bookings. Returns `204 No Content`.

## Bookings

### `POST /bookings` 🔒

**Request**

```json
{
  "origin": "Connaught Place",
  "destination": "IGI Airport",
  "depart_time": "09:30 AM",
  "driver_preference": "female",
  "urgent": true
}
```

`driver_preference` ∈ `"any" | "male" | "female"`.

**Response `201`**

```json
{
  "id": 12,
  "origin": "Connaught Place",
  "destination": "IGI Airport",
  "depart_time": "09:30 AM",
  "driver_preference": "female",
  "urgent": true,
  "distance_km": null,
  "fare": null,
  "created_at": "2026-06-08T10:05:00Z"
}
```

### `GET /bookings` 🔒

Returns the authenticated account's bookings, newest first.

```json
[ { "id": 12, "origin": "Connaught Place", "destination": "IGI Airport", "...": "..." } ]
```

## Billing

### `POST /billing/estimate`

Public. Estimates a fare from a distance (`fare = distance_km × FARE_RATE_PER_KM`).

**Request**

```json
{ "distance_km": 12.5 }
```

**Response `200`**

```json
{
  "distance_km": 12.5,
  "rate_per_km": 5.0,
  "fare": 62.5,
  "currency_code": "INR",
  "currency_symbol": "₹"
}
```

`422` if `distance_km` is not greater than `0`.

## Meta

| Endpoint | Description |
|---|---|
| `GET /` | API name, version and useful links |
| `GET /health` | Health check → `{ "status": "ok" }` |

## Error format

FastAPI returns errors as `{ "detail": "..." }` for handled cases, and a list of
field errors for validation (`422`):

```json
{ "detail": [ { "loc": ["body", "password"], "msg": "String should have at least 8 characters", "type": "string_too_short" } ] }
```
