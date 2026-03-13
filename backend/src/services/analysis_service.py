from sqlmodel import Session, select, func
from typing import Optional, List
from src.models.energy_balance import EnergyBalance
from src.schemas.energy import (
    GenerationMixResponse, GenerationMixDataPoint,
    SubsystemComparisonResponse, SubsystemComparisonDataPoint,
    CostEstimateResponse, SubsystemCostEstimate,
    InsightsResponse, MetricAnomaly
)

from src.config.settings import envs

class AnalysisService:
    def __init__(self, session: Session):
        self.session = session

    def get_generation_mix(self, year: Optional[int] = None) -> GenerationMixResponse:
        statement = select(
            EnergyBalance.year,
            EnergyBalance.month,
            func.avg(EnergyBalance.hydraulic_generation).label("hydraulic"),
            func.avg(EnergyBalance.thermal_generation).label("thermal"),
            func.avg(EnergyBalance.wind_generation).label("wind"),
            func.avg(EnergyBalance.photovoltaic_generation).label("photovoltaic")
        ).group_by(EnergyBalance.year, EnergyBalance.month).order_by(EnergyBalance.year, EnergyBalance.month)

        if year:
            statement = statement.where(EnergyBalance.year == year)

        results = self.session.exec(statement).all()
        
        data_points = []
        for row in results:
            date_label = f"{row.year}-{row.month:02d}"
            data_points.append(GenerationMixDataPoint(
                date_label=date_label,
                hydraulic=row.hydraulic or 0.0,
                thermal=row.thermal or 0.0,
                wind=row.wind or 0.0,
                photovoltaic=row.photovoltaic or 0.0
            ))
            
        return GenerationMixResponse(data=data_points)

    def get_subsystems_comparison(self, year: Optional[int] = None) -> SubsystemComparisonResponse:
        statement = select(
            EnergyBalance.subsystem,
            func.avg(EnergyBalance.hydraulic_generation + 
                     EnergyBalance.thermal_generation + 
                     EnergyBalance.wind_generation + 
                     EnergyBalance.photovoltaic_generation).label("generation"),
            func.avg(EnergyBalance.load).label("load"),
            func.avg(EnergyBalance.interchange).label("interchange")
        ).group_by(EnergyBalance.subsystem).order_by(EnergyBalance.subsystem)
        
        if year:
            statement = statement.where(EnergyBalance.year == year)
            
        results = self.session.exec(statement).all()
        
        data_points = []
        for row in results:
            data_points.append(SubsystemComparisonDataPoint(
                subsystem=row.subsystem,
                generation=row.generation or 0.0,
                load=row.load or 0.0,
                interchange=row.interchange or 0.0
            ))
            
        return SubsystemComparisonResponse(data=data_points)

    def get_cost_estimate(self, year: Optional[int] = None, month: Optional[int] = None) -> CostEstimateResponse:
        total_cost_brl = 0.0
        subsystem_estimates: List[SubsystemCostEstimate] = []
        
        statement = select(
            EnergyBalance.subsystem,
            func.sum(EnergyBalance.thermal_generation).label("thermal_mwh"),
            func.avg(EnergyBalance.thermal_generation).label("thermal_avg_mw")
        ).group_by(EnergyBalance.subsystem)
        
        if year:
            statement = statement.where(EnergyBalance.year == year)
        if month:
            statement = statement.where(EnergyBalance.month == month)
            
        results = self.session.exec(statement).all()
        
        for row in results:
            thermal_mwh = row.thermal_mwh or 0.0
            thermal_avg_mw = row.thermal_avg_mw or 0.0
            
            estimated_cost = thermal_mwh * envs.REFERENCE_CVU
            total_cost_brl += estimated_cost
            
            subsystem_estimates.append(SubsystemCostEstimate(
                subsystem=row.subsystem,
                thermal_generation=thermal_avg_mw,
                estimated_cost_brl=estimated_cost
            ))
            
        period_str = "All Time"
        if year and month:
            period_str = f"{month}/{year}"
        elif year:
            period_str = str(year)
            
        return CostEstimateResponse(
            period=period_str,
            reference_cvu=envs.REFERENCE_CVU,
            subsystems=subsystem_estimates,
            total_estimated_cost_brl=total_cost_brl
        )

    def get_insights(self, year: Optional[int] = None) -> InsightsResponse:
        if year is None:
            return self._get_global_insights()
        return self._get_yearly_insights(year)

    def _get_global_insights(self) -> InsightsResponse:
        ren_stmt = select(
            EnergyBalance.year,
            func.avg(EnergyBalance.wind_generation + EnergyBalance.photovoltaic_generation).label("renewables")
        ).group_by(EnergyBalance.year).order_by(EnergyBalance.year)
        
        ren_results = self.session.exec(ren_stmt).all()
        
        yoy_growth = None
        if len(ren_results) >= 2:
            last_year = ren_results[-1].renewables or 0
            prev_year = ren_results[-2].renewables or 0
            if prev_year > 0:
                yoy_growth = ((last_year - prev_year) / prev_year) * 100.0

        thm_stmt = select(
            EnergyBalance.year,
            EnergyBalance.month,
            func.avg(EnergyBalance.thermal_generation).label("thermal")
        ).group_by(EnergyBalance.year, EnergyBalance.month).order_by(func.avg(EnergyBalance.thermal_generation).desc()).limit(1)
        
        thm_result = self.session.exec(thm_stmt).first()
        highest_thermal = None
        if thm_result:
            highest_thermal = MetricAnomaly(
                label=f"{thm_result.year}-{thm_result.month:02d}",
                value=thm_result.thermal or 0.0,
                description="Highest thermal generation month (cost anomaly)"
            )
            
        int_stmt = select(
            EnergyBalance.subsystem,
            func.avg(EnergyBalance.interchange).label("total_interchange")
        ).group_by(EnergyBalance.subsystem).order_by(func.avg(EnergyBalance.interchange)).limit(1)
        
        int_result = self.session.exec(int_stmt).first()
        net_importer = None
        if int_result:
            net_importer = int_result.subsystem

        return InsightsResponse(
            renewables_yoy_growth_percent=yoy_growth,
            highest_thermal_dispatch_month=highest_thermal,
            net_importer_subsystem=net_importer
        )

    def _get_yearly_insights(self, year: int) -> InsightsResponse:
        ren_stmt = select(
            EnergyBalance.year,
            func.avg(EnergyBalance.wind_generation + EnergyBalance.photovoltaic_generation).label("renewables")
        ).where(
            EnergyBalance.year.in_([year - 1, year])
        ).group_by(EnergyBalance.year).order_by(EnergyBalance.year)

        ren_results = self.session.exec(ren_stmt).all()

        yoy_growth = None
        if len(ren_results) == 2:
            prev_val = ren_results[0].renewables or 0
            curr_val = ren_results[1].renewables or 0
            if prev_val > 0:
                yoy_growth = ((curr_val - prev_val) / prev_val) * 100.0

        thm_stmt = select(
            EnergyBalance.year,
            EnergyBalance.month,
            func.avg(EnergyBalance.thermal_generation).label("thermal")
        ).where(
            EnergyBalance.year == year
        ).group_by(EnergyBalance.year, EnergyBalance.month).order_by(
            func.avg(EnergyBalance.thermal_generation).desc()
        ).limit(1)

        thm_result = self.session.exec(thm_stmt).first()
        highest_thermal = None
        if thm_result:
            highest_thermal = MetricAnomaly(
                label=f"{thm_result.year}-{thm_result.month:02d}",
                value=thm_result.thermal or 0.0,
                description=f"Highest thermal generation month in {year}"
            )

        int_stmt = select(
            EnergyBalance.subsystem,
            func.avg(EnergyBalance.interchange).label("total_interchange")
        ).where(
            EnergyBalance.year == year
        ).group_by(EnergyBalance.subsystem).order_by(
            func.avg(EnergyBalance.interchange)
        ).limit(1)

        int_result = self.session.exec(int_stmt).first()
        net_importer = None
        if int_result:
            net_importer = int_result.subsystem

        return InsightsResponse(
            renewables_yoy_growth_percent=yoy_growth,
            highest_thermal_dispatch_month=highest_thermal,
            net_importer_subsystem=net_importer
        )

