"""Billing route: estimate a fare from a distance.

Replaces the original menu option 13 (bill verification). It is a pure
calculation with no stored state, so it is safe to expose publicly.
"""

from __future__ import annotations

from fastapi import APIRouter

from app.core.config import get_settings
from app.schemas.billing import BillingRequest, BillingResponse
from app.services import billing_service

router = APIRouter(prefix="/billing", tags=["billing"])
settings = get_settings()


@router.post("/estimate", response_model=BillingResponse)
def estimate(payload: BillingRequest) -> BillingResponse:
    """Estimate the fare for a trip of the given distance."""
    fare = billing_service.estimate_fare(payload.distance_km)
    return BillingResponse(
        distance_km=payload.distance_km,
        rate_per_km=settings.fare_rate_per_km,
        fare=fare,
        currency_code=settings.currency_code,
        currency_symbol=settings.currency_symbol,
    )
