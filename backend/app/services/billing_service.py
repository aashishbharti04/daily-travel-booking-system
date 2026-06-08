"""Fare calculation. Preserves the original 'distance * 5' rule, but the rate
is now configurable instead of a magic number.
"""

from __future__ import annotations

from app.core.config import get_settings

settings = get_settings()


def estimate_fare(distance_km: float) -> float:
    """Return the fare for a given distance, rounded to 2 decimals."""
    return round(distance_km * settings.fare_rate_per_km, 2)
