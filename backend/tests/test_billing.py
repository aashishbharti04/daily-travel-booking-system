"""Tests for fare estimation (preserves the original distance * 5 logic)."""

from __future__ import annotations

from fastapi.testclient import TestClient

ESTIMATE = "/api/v1/billing/estimate"


def test_estimate_fare(client: TestClient):
    response = client.post(ESTIMATE, json={"distance_km": 10})
    assert response.status_code == 200
    body = response.json()
    assert body["fare"] == 50.0  # 10 km * 5 per km
    assert body["rate_per_km"] == 5.0


def test_estimate_rejects_non_positive_distance(client: TestClient):
    assert client.post(ESTIMATE, json={"distance_km": 0}).status_code == 422
    assert client.post(ESTIMATE, json={"distance_km": -3}).status_code == 422
