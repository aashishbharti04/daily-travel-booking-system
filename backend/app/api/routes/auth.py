"""Authentication & account routes: register, login, profile, delete.

Replaces the original menu options 1 (login), 2 (create account) and 3
(delete account) with secure, validated REST endpoints.
"""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, status

from app.api.deps import CurrentAccount, DbSession
from app.core.security import create_access_token
from app.schemas.account import AccountCreate, AccountLogin, AccountOut
from app.schemas.token import Token
from app.services import account_service
from app.services.account_service import DuplicateAccountError

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
def register(payload: AccountCreate, db: DbSession) -> Token:
    """Create a new account and return an access token (auto-login)."""
    try:
        account = account_service.create_account(db, payload)
    except DuplicateAccountError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this phone number already exists.",
        ) from None

    token = create_access_token(subject=account.id)
    return Token(access_token=token, account=AccountOut.model_validate(account))


@router.post("/login", response_model=Token)
def login(payload: AccountLogin, db: DbSession) -> Token:
    """Authenticate with phone number + password and return an access token."""
    account = account_service.authenticate(db, payload.phone_number, payload.password)
    if account is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid phone number or password.",
        )

    token = create_access_token(subject=account.id)
    return Token(access_token=token, account=AccountOut.model_validate(account))


@router.get("/me", response_model=AccountOut)
def read_me(current_account: CurrentAccount) -> AccountOut:
    """Return the currently authenticated account's profile."""
    return AccountOut.model_validate(current_account)


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def delete_me(current_account: CurrentAccount, db: DbSession) -> None:
    """Delete the authenticated account and all of its bookings."""
    account_service.delete_account(db, current_account)
