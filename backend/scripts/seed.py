"""Seed the database with a demo account and sample bookings.

Run from the backend directory:  python -m scripts.seed
Useful for local development, demos and screenshots.
"""

from __future__ import annotations

from app.db.base import SessionLocal, init_db
from app.schemas.account import AccountCreate
from app.schemas.booking import BookingCreate, DriverPreference
from app.services import account_service, booking_service
from app.services.account_service import DuplicateAccountError

DEMO_PHONE = "9876543210"
DEMO_PASSWORD = "demo1234"


def main() -> None:
    init_db()
    db = SessionLocal()
    try:
        try:
            account = account_service.create_account(
                db,
                AccountCreate(phone_number=DEMO_PHONE, name="Demo User", password=DEMO_PASSWORD),
            )
            print(f"Created demo account: {DEMO_PHONE} / {DEMO_PASSWORD}")
        except DuplicateAccountError:
            account = account_service.get_by_phone(db, DEMO_PHONE)
            print("Demo account already exists, reusing it.")

        assert account is not None
        samples = [
            BookingCreate(
                origin="Connaught Place",
                destination="IGI Airport",
                depart_time="09:30 AM",
                driver_preference=DriverPreference.any,
                urgent=True,
            ),
            BookingCreate(
                origin="Saket",
                destination="Cyber Hub, Gurgaon",
                depart_time="06:00 PM",
                driver_preference=DriverPreference.female,
                urgent=False,
            ),
        ]
        for sample in samples:
            booking_service.create_booking(db, account.id, sample)
        print(f"Seeded {len(samples)} sample bookings.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
