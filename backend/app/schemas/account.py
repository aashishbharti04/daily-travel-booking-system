"""Account-related request/response schemas with strict input validation."""

from __future__ import annotations

from datetime import datetime
from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, StringConstraints

# Reusable, validated field types.
PhoneNumber = Annotated[
    str,
    StringConstraints(strip_whitespace=True, pattern=r"^\+?[0-9]{7,15}$"),
]
Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=120)]
Password = Annotated[str, StringConstraints(min_length=8, max_length=72)]


class AccountCreate(BaseModel):
    phone_number: PhoneNumber = Field(..., examples=["9876543210"])
    name: Name = Field(..., examples=["Ada Lovelace"])
    password: Password = Field(..., examples=["str0ngP@ssw0rd"])


class AccountLogin(BaseModel):
    phone_number: PhoneNumber
    password: Password


class AccountOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    phone_number: str
    name: str
    created_at: datetime
