from typing import Generic, TypeVar
from sqlmodel import Session
from src.config.settings import get_database_engine, SourceStorage
from pydantic import BaseModel


def get_db(env: SourceStorage = SourceStorage.DEV):
  engine = get_database_engine(env)
  with Session(engine) as session:
    yield session
