import polars as pl

df = pl.read_csv("ons_cvu_data.csv", separator=";")

df_thermal = df.filter(pl.col("val_cvu") > 0)

print(f"Total de registros com CVU > 0: {len(df_thermal)}")
print(f"Total de usinas únicas: {df_thermal['cod_usinaplanejamento'].n_unique()}")

avg_per_plant = df_thermal.group_by("cod_usinaplanejamento").agg([
    pl.col("val_cvu").mean().alias("avg_cvu"),
    pl.col("nom_usina").first().alias("nome"),
    pl.col("nom_subsistema").first().alias("subsistema"),
    pl.col("val_cvu").count().alias("n_registros"),
])

print("\nTop 10 usinas mais caras (CVU médio):")
print(avg_per_plant.sort("avg_cvu", descending=True).head(10).select(["nome", "subsistema", "avg_cvu", "n_registros"]))

weighted_avg = avg_per_plant["avg_cvu"].mean()
print(f"\n>>> CVU médio ponderado por usina (2024): R$ {weighted_avg:.2f}/MWh")

avg_per_sub = df_thermal.group_by("nom_subsistema").agg(
    pl.col("val_cvu").mean().alias("avg_cvu")
).sort("avg_cvu", descending=True)
print("\nCVU médio por subsistema:")
print(avg_per_sub)
