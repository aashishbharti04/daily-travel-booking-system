"""Account business logic: registration, authentication and deletion.

All database access uses the SQLAlchemy ORM with bound parameters, which
eliminates the SQL-injection vulnerabilities present in the original CLI.
"""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import hash_password, verify_password
from app.db.models import Account
from app.schemas.account import AccountCreate


class DuplicateAccountError(Exception):
    """Raised when registering a phone number that already exists."""


def get_by_phone(db: Session, phone_number: str) -> Account | None:
    return db.scalar(select(Account).where(Account.phone_number == phone_number))


def get_by_id(db: Session, account_id: int) -> Account | None:
    return db.get(Account, account_id)


def create_account(db: Session, payload: AccountCreate) -> Account:
    if get_by_phone(db, payload.phone_number) is not None:
        raise DuplicateAccountError(payload.phone_number)

    account = Account(
        phone_number=payload.phone_number,
        name=payload.name,
        hashed_password=hash_password(payload.password),
    )
    db.add(account)
    db.commit()
    db.refresh(account)
    return account


def authenticate(db: Session, phone_number: str, password: str) -> Account | None:
    """Return the account if credentials are valid, else ``None``."""
    account = get_by_phone(db, phone_number)
    if account is None:
        # Hash a throwaway value to keep timing roughly constant and avoid
        # leaking whether the phone number exists.
        verify_password(password, "$2b$12$" + "x" * 53)
        return None
    if not verify_password(password, account.hashed_password):
        return None
    return account


def delete_account(db: Session, account: Account) -> None:
    """Delete an account and (via cascade) all of its bookings."""
    db.delete(account)
    db.commit()
