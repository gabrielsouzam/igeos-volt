import os
from enum import Enum
from pathlib import Path

from fastapi import HTTPException
from pydantic_settings import BaseSettings as PydanticBaseSettings
from dotenv import load_dotenv

from sqlmodel import create_engine
from sqlalchemy import Engine


class SourceStorage(Enum):
    DEV = "DEV"
    dev = "dev"


class BaseSettings(PydanticBaseSettings):
    def __getattribute__(self, item):
        attr = object.__getattribute__(self, item)
        if attr is None:
            raise NotImplementedError(f"Env var {item} not implemented")
        return attr


class EnvironmentVariables(BaseSettings):
    load_dotenv()
    SQLALCHEMY_DATABASE_DEV_URL: str = os.getenv(
        "DATABASE_URL",
        "postgresql://igeos:igeos_volt_2024@localhost:5432/igeos_volt",
    )
    REFERENCE_CVU: float = float(os.getenv("REFERENCE_CVU", "813.54"))


envs = EnvironmentVariables()

dev_pool = create_engine(
    envs.SQLALCHEMY_DATABASE_DEV_URL,
    pool_recycle=3600,
    pool_size=10,
    max_overflow=5,
    connect_args={"options": "-c timezone=America/Fortaleza"},
)


def get_database_engine(storage_env: SourceStorage) -> Engine | None:
    if storage_env == SourceStorage.DEV or storage_env == SourceStorage.dev:
        return dev_pool
    else:
        raise HTTPException(400, "User dev options only")

