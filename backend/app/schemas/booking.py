"""Booking request/response schemas."""

from __future__ import annotations

from datetime import datetime
from enum import StrEnum
from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, StringConstraints

Location = Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=120)]
DepartTime = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=60)]


class DriverPreference(StrEnum):
    any = "any"
    male = "male"
    female = "female"


class BookingCreate(BaseModel):
    origin: Location = Field(..., examples=["Connaught Place"])
    destination: Location = Field(..., examples=["IGI Airport"])
    depart_time: DepartTime = Field(..., examples=["09:30 AM"])
    driver_preference: DriverPreference = DriverPreference.any
    urgent: bool = False


class BookingOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    origin: str
    destination: str
    depart_time: str
    driver_preference: str
    urgent: bool
    distance_km: float | None
    fare: float | None
    created_at: datetime
