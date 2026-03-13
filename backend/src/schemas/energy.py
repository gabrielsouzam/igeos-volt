from pydantic import BaseModel
from typing import List, Optional


class GlobalKPIsResponse(BaseModel):
    total_hydraulic: float
    total_thermal: float
    total_wind: float
    total_photovoltaic: float
    total_load: float
    total_interchange: float
    total_generation: float

class GenerationMixDataPoint(BaseModel):
    date_label: str
    hydraulic: float
    thermal: float
    wind: float
    photovoltaic: float

class GenerationMixResponse(BaseModel):
    data: List[GenerationMixDataPoint]

class SubsystemComparisonDataPoint(BaseModel):
    subsystem: str
    generation: float
    load: float
    interchange: float

class SubsystemComparisonResponse(BaseModel):
    data: List[SubsystemComparisonDataPoint]

class SubsystemCostEstimate(BaseModel):
    subsystem: str
    thermal_generation: float
    estimated_cost_brl: float

class CostEstimateResponse(BaseModel):
    period: str
    reference_cvu: float
    disclaimer: str = "CVU médio ponderado por usina — Fonte: ONS CVU_USINA_TERMICA_2024 (R$/MWh)"
    subsystems: List[SubsystemCostEstimate]
    total_estimated_cost_brl: float

class AvailableFiltersResponse(BaseModel):
    years: List[int]
    subsystems: List[str]

class MetricAnomaly(BaseModel):
    label: str
    value: float
    description: str

class InsightsResponse(BaseModel):
    renewables_yoy_growth_percent: Optional[float]
    highest_thermal_dispatch_month: Optional[MetricAnomaly]
    net_importer_subsystem: Optional[str]
