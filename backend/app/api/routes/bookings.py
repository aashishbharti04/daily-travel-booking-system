"""Booking routes: create a ride and view the travel log.

Replaces the original menu options 12 (book a board) and 14 (my travel log).
"""

from __future__ import annotations

from fastapi import APIRouter, status

from app.api.deps import CurrentAccount, DbSession
from app.schemas.booking import BookingCreate, BookingOut
from app.services import booking_service

router = APIRouter(prefix="/bookings", tags=["bookings"])


@router.post("", response_model=BookingOut, status_code=status.HTTP_201_CREATED)
def create_booking(
    payload: BookingCreate, current_account: CurrentAccount, db: DbSession
) -> BookingOut:
    """Book a ride for the authenticated account."""
    booking = booking_service.create_booking(db, current_account.id, payload)
    return BookingOut.model_validate(booking)


@router.get("", response_model=list[BookingOut])
def list_my_bookings(current_account: CurrentAccount, db: DbSession) -> list[BookingOut]:
    """Return the authenticated account's bookings (most recent first)."""
    bookings = booking_service.list_bookings(db, current_account.id)
    return [BookingOut.model_validate(b) for b in bookings]
