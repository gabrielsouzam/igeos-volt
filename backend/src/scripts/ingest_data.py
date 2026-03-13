import os
import sys
import polars as pl
from sqlmodel import Session

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from src.models.energy_balance import EnergyBalance
from src.config.settings import get_database_engine, SourceStorage

def ingest():
    default_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "../../raw", "ons_energy_data.csv")
    csv_path = os.environ.get("DATASET_PATH", default_path)
    csv_path = os.path.abspath(csv_path)
    print(f"Reading from {csv_path}...")
    
    schema_overrides = {
        "geracao_hidraulica_verificada": pl.Float64,
        "geracao_termica_verificada": pl.Float64,
        "geracao_eolica_verificada": pl.Float64,
        "geracao_fotovoltaica_verificada": pl.Float64,
        "carga_verificada": pl.Float64,
        "intercambio_verificado": pl.Float64
    }
    df = pl.read_csv(csv_path, schema_overrides=schema_overrides)

    colunas_conversao = list(schema_overrides.keys())
    
    for col in colunas_conversao:
        if col in df.columns:
            df = df.with_columns((pl.col(col) / 100_000_000).alias(col))
            
    df = df.rename({
        "ano": "year",
        "mes": "month",
        "data": "recorded_date",
        "hora": "recorded_time",
        "id_subsistema": "subsystem_id",
        "subsistema": "subsystem",
        "geracao_hidraulica_verificada": "hydraulic_generation",
        "geracao_termica_verificada": "thermal_generation",
        "geracao_eolica_verificada": "wind_generation",
        "geracao_fotovoltaica_verificada": "photovoltaic_generation",
        "carga_verificada": "load",
        "intercambio_verificado": "interchange",
    })
    
    records = df.to_dicts()
    engine = get_database_engine(SourceStorage.DEV)
    print(f"Inserting {len(records)} records...")
    
    with Session(engine) as session:
        batch_size = 5000
        for i in range(0, len(records), batch_size):
            batch = records[i:i + batch_size]
            instances = [EnergyBalance(**row) for row in batch]
            session.add_all(instances)
            session.commit()
            print(f"Inserted batch {i} to {i + len(batch)}")

    print("Ingestion complete.")

if __name__ == "__main__":
    ingest()
