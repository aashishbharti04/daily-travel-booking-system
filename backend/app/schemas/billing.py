"""Billing schemas. Preserves the original 'distance * rate' fare logic."""

from __future__ import annotations

from pydantic import BaseModel, Field


class BillingRequest(BaseModel):
    distance_km: float = Field(..., gt=0, le=100_000, examples=[12.5])


class BillingResponse(BaseModel):
    distance_km: float
    rate_per_km: float
    fare: float
    currency_code: str
    currency_symbol: str
