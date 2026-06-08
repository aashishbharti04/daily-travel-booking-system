"""JWT token schemas."""

from __future__ import annotations

from pydantic import BaseModel

from app.schemas.account import AccountOut


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    account: AccountOut
