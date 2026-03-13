from sqlmodel import SQLModel, Field
from datetime import date as dt_date
from datetime import time as dt_time
from typing import Optional


class EnergyBalance(SQLModel, table=True):
    __tablename__ = "energy_balance"

    id: Optional[int] = Field(default=None, primary_key=True)
    year: int = Field(index=True)
    month: int
    recorded_date: dt_date = Field(index=True)
    recorded_time: Optional[dt_time] = None
    subsystem_id: str = Field(max_length=10, index=True)
    subsystem: str = Field(max_length=50)
    hydraulic_generation: Optional[float] = None
    thermal_generation: Optional[float] = None
    wind_generation: Optional[float] = None
    photovoltaic_generation: Optional[float] = None
    load: Optional[float] = None
    interchange: Optional[float] = None
