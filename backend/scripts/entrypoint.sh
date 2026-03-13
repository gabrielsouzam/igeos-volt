#!/bin/bash

echo ">>> Running database migrations..."
alembic upgrade head || exit 1

echo ">>> Checking if data has already been ingested..."
python - <<'EOF'
import sys
from sqlmodel import Session, select, func
from src.config.settings import get_database_engine, SourceStorage
from src.models.energy_balance import EnergyBalance

try:
    engine = get_database_engine(SourceStorage.DEV)
    with Session(engine) as session:
        count = session.exec(select(func.count()).select_from(EnergyBalance)).one()
        if count > 0:
            print(f"Data already ingested ({count} rows). Skipping...")
            sys.exit(0)
        else:
            print("No data found. Starting ingestion...")
            sys.exit(1)
except Exception as e:
    print(f"Error checking database: {e}")
    sys.exit(1)
EOF

if [ $? -ne 0 ]; then
    echo ">>> Ingesting data..."
    python -m src.scripts.ingest_data || exit 1
fi

echo ">>> Starting API server..."
exec uvicorn src.app:app --host 0.0.0.0 --port 8000
