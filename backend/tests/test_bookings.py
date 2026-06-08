"""Tests for creating bookings and reading the travel log."""

from __future__ import annotations

from fastapi.testclient import TestClient

BOOKINGS = "/api/v1/bookings"

VALID_BOOKING = {
    "origin": "Connaught Place",
    "destination": "IGI Airport",
    "depart_time": "09:30 AM",
    "driver_preference": "female",
    "urgent": True,
}


def test_create_booking_requires_auth(client: TestClient):
    assert client.post(BOOKINGS, json=VALID_BOOKING).status_code == 401


def test_create_and_list_bookings(client: TestClient, auth_headers: dict[str, str]):
    created = client.post(BOOKINGS, json=VALID_BOOKING, headers=auth_headers)
    assert created.status_code == 201
    body = created.json()
    assert body["origin"] == "Connaught Place"
    assert body["driver_preference"] == "female"
    assert body["urgent"] is True

    listed = client.get(BOOKINGS, headers=auth_headers)
    assert listed.status_code == 200
    items = listed.json()
    assert len(items) == 1
    assert items[0]["destination"] == "IGI Airport"


def test_invalid_driver_preference_rejected(client: TestClient, auth_headers: dict[str, str]):
    payload = {**VALID_BOOKING, "driver_preference": "robot"}
    assert client.post(BOOKINGS, json=payload, headers=auth_headers).status_code == 422


def test_bookings_are_scoped_per_account(client: TestClient, auth_headers: dict[str, str]):
    client.post(BOOKINGS, json=VALID_BOOKING, headers=auth_headers)

    other = client.post(
        "/api/v1/auth/register",
        json={"phone_number": "1234509876", "name": "Other", "password": "secret123"},
    )
    other_headers = {"Authorization": f"Bearer {other.json()['access_token']}"}
    listed = client.get(BOOKINGS, headers=other_headers)
    assert listed.status_code == 200
    assert listed.json() == []
