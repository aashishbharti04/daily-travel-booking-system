"""Booking business logic: create a ride and list a user's travel log."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import Booking
from app.schemas.booking import BookingCreate


def create_booking(db: Session, account_id: int, payload: BookingCreate) -> Booking:
    booking = Booking(
        account_id=account_id,
        origin=payload.origin,
        destination=payload.destination,
        depart_time=payload.depart_time,
        driver_preference=payload.driver_preference.value,
        urgent=payload.urgent,
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking


def list_bookings(db: Session, account_id: int) -> list[Booking]:
    """Return an account's bookings, most recent first (the 'travel log')."""
    stmt = (
        select(Booking)
        .where(Booking.account_id == account_id)
        .order_by(Booking.created_at.desc(), Booking.id.desc())
    )
    return list(db.scalars(stmt).all())
