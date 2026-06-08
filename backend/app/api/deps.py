"""Shared FastAPI dependencies (authentication)."""

from __future__ import annotations

from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.security import decode_access_token
from app.db.base import get_db
from app.db.models import Account
from app.services import account_service

bearer_scheme = HTTPBearer(auto_error=False, description="JWT access token")

_CREDENTIALS_EXC = HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail="Could not validate credentials",
    headers={"WWW-Authenticate": "Bearer"},
)


def get_current_account(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer_scheme)],
    db: Annotated[Session, Depends(get_db)],
) -> Account:
    """Resolve and return the authenticated account, or raise 401."""
    if credentials is None:
        raise _CREDENTIALS_EXC

    subject = decode_access_token(credentials.credentials)
    if subject is None:
        raise _CREDENTIALS_EXC

    try:
        account_id = int(subject)
    except (TypeError, ValueError):
        raise _CREDENTIALS_EXC from None

    account = account_service.get_by_id(db, account_id)
    if account is None:
        raise _CREDENTIALS_EXC
    return account


CurrentAccount = Annotated[Account, Depends(get_current_account)]
DbSession = Annotated[Session, Depends(get_db)]
