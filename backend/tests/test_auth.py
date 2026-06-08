"""Tests for registration, login, profile and account deletion."""

from __future__ import annotations

from fastapi.testclient import TestClient

REGISTER = "/api/v1/auth/register"
LOGIN = "/api/v1/auth/login"
ME = "/api/v1/auth/me"


def _register(client: TestClient, phone="9876543210", name="Ada", password="secret123"):
    return client.post(REGISTER, json={"phone_number": phone, "name": name, "password": password})


def test_register_returns_token_and_account(client: TestClient):
    response = _register(client)
    assert response.status_code == 201
    body = response.json()
    assert body["token_type"] == "bearer"
    assert body["access_token"]
    assert body["account"]["phone_number"] == "9876543210"
    assert "password" not in body["account"]


def test_register_duplicate_is_conflict(client: TestClient):
    _register(client)
    response = _register(client)
    assert response.status_code == 409


def test_register_rejects_invalid_phone(client: TestClient):
    response = _register(client, phone="not-a-phone")
    assert response.status_code == 422


def test_register_rejects_short_password(client: TestClient):
    response = _register(client, password="short")
    assert response.status_code == 422


def test_login_success(client: TestClient):
    _register(client)
    response = client.post(LOGIN, json={"phone_number": "9876543210", "password": "secret123"})
    assert response.status_code == 200
    assert response.json()["access_token"]


def test_login_wrong_password(client: TestClient):
    _register(client)
    response = client.post(LOGIN, json={"phone_number": "9876543210", "password": "wrongpass1"})
    assert response.status_code == 401


def test_login_unknown_user(client: TestClient):
    response = client.post(LOGIN, json={"phone_number": "1112223334", "password": "secret123"})
    assert response.status_code == 401


def test_me_requires_auth(client: TestClient):
    assert client.get(ME).status_code == 401


def test_me_returns_profile(client: TestClient, auth_headers: dict[str, str]):
    response = client.get(ME, headers=auth_headers)
    assert response.status_code == 200
    assert response.json()["name"] == "Test User"


def test_delete_account(client: TestClient, auth_headers: dict[str, str]):
    assert client.delete(ME, headers=auth_headers).status_code == 204
    # Logging in again should now fail.
    response = client.post(LOGIN, json={"phone_number": "9876543210", "password": "secret123"})
    assert response.status_code == 401
