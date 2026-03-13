from fastapi import APIRouter, Depends, Query
from sqlmodel import Session
from typing import Optional

from src.config.session import get_db
from src.schemas.energy import (
    GlobalKPIsResponse,
    AvailableFiltersResponse,
    GenerationMixResponse,
    SubsystemComparisonResponse,
    CostEstimateResponse,
    InsightsResponse
)
from src.services.kpi_service import KPIService
from src.services.analysis_service import AnalysisService

router = APIRouter(prefix="/energy", tags=["Energy Insights"])

@router.get("/kpis", response_model=GlobalKPIsResponse)
def get_kpis(
    year: Optional[int] = Query(None, description="Filter by generic year"),
    month: Optional[int] = Query(None, description="Filter by month number (1-12)"),
    session: Session = Depends(get_db)
):
    service = KPIService(session)
    return service.get_global_kpis(year=year, month=month)

@router.get("/filters", response_model=AvailableFiltersResponse)
def get_filters(session: Session = Depends(get_db)):
    service = KPIService(session)
    return service.get_available_filters()

@router.get("/generation-mix", response_model=GenerationMixResponse)
def get_generation_mix(
    year: Optional[int] = Query(None, description="Optional year filter"),
    session: Session = Depends(get_db)
):
    service = AnalysisService(session)
    return service.get_generation_mix(year=year)

@router.get("/subsystems-comparison", response_model=SubsystemComparisonResponse)
def get_subsystems_comparison(
    year: Optional[int] = Query(None, description="Optional year filter"),
    session: Session = Depends(get_db)
):
    service = AnalysisService(session)
    return service.get_subsystems_comparison(year=year)

@router.get("/cost-estimate", response_model=CostEstimateResponse)
def get_cost_estimate(
    year: Optional[int] = Query(None),
    month: Optional[int] = Query(None),
    session: Session = Depends(get_db)
):
    service = AnalysisService(session)
    return service.get_cost_estimate(year=year, month=month)

@router.get("/insights", response_model=InsightsResponse)
def get_insights(
    year: Optional[int] = Query(None, description="Optional year filter"),
    session: Session = Depends(get_db)
):
    service = AnalysisService(session)
    return service.get_insights(year=year)
