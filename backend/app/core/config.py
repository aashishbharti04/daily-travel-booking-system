"""Application configuration.

All settings are read from environment variables (or a local ``.env`` file)
via :mod:`pydantic-settings`. This replaces the original project's hardcoded
database credentials and keeps secrets out of source control.
"""

from __future__ import annotations

from functools import lru_cache

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Strongly-typed, validated application settings."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # --- Application -------------------------------------------------------
    app_name: str = "Daily Travel Booking System API"
    app_version: str = "1.0.0"
    environment: str = "development"
    debug: bool = False
    api_prefix: str = "/api/v1"

    # --- Security ---------------------------------------------------------
    # IMPORTANT: override SECRET_KEY in every real deployment.
    # Generate one with:  python -c "import secrets; print(secrets.token_urlsafe(48))"
    secret_key: str = Field(
        default="dev-only-insecure-secret-change-me-in-production",
        min_length=16,
    )
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24  # 24 hours

    # --- Database ---------------------------------------------------------
    # SQLite by default (zero-config). Swap to Postgres/MySQL by changing the URL,
    # e.g. postgresql+psycopg://user:pass@host:5432/dbname
    database_url: str = "sqlite:///./travel_booking.db"

    # --- CORS -------------------------------------------------------------
    # Comma-separated list of allowed origins for the browser frontend.
    cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]

    # --- Business rules ---------------------------------------------------
    fare_rate_per_km: float = 5.0  # Original CLI used distance * 5
    currency_code: str = "INR"
    currency_symbol: str = "₹"

    @field_validator("cors_origins", mode="before")
    @classmethod
    def _split_cors_origins(cls, value: object) -> object:
        """Allow CORS origins to be provided as a comma-separated string."""
        if isinstance(value, str):
            return [origin.strip() for origin in value.split(",") if origin.strip()]
        return value

    @property
    def is_production(self) -> bool:
        return self.environment.lower() in {"production", "prod"}


@lru_cache
def get_settings() -> Settings:
    """Return a cached singleton of the application settings."""
    return Settings()
