from sqlmodel import Session, select, func
from typing import Optional
from src.models.energy_balance import EnergyBalance
from src.schemas.energy import GlobalKPIsResponse, AvailableFiltersResponse

class KPIService:
    def __init__(self, session: Session):
        self.session = session

    def get_global_kpis(self, year: Optional[int] = None, month: Optional[int] = None) -> GlobalKPIsResponse:
        statement = select(
            func.avg(EnergyBalance.hydraulic_generation).label("total_hydraulic"),
            func.avg(EnergyBalance.thermal_generation).label("total_thermal"),
            func.avg(EnergyBalance.wind_generation).label("total_wind"),
            func.avg(EnergyBalance.photovoltaic_generation).label("total_photovoltaic"),
            func.avg(EnergyBalance.load).label("total_load"),
            func.avg(EnergyBalance.interchange).label("total_interchange"),
        )

        if year:
            statement = statement.where(EnergyBalance.year == year)
        if month:
            statement = statement.where(EnergyBalance.month == month)

        result = self.session.exec(statement).first()

        total_hyd = result.total_hydraulic or 0.0
        total_thm = result.total_thermal or 0.0
        total_wnd = result.total_wind or 0.0
        total_pho = result.total_photovoltaic or 0.0
        total_load = result.total_load or 0.0
        total_interchange = result.total_interchange or 0.0
        
        total_generation = total_hyd + total_thm + total_wnd + total_pho

        return GlobalKPIsResponse(
            total_hydraulic=total_hyd,
            total_thermal=total_thm,
            total_wind=total_wnd,
            total_photovoltaic=total_pho,
            total_load=total_load,
            total_interchange=total_interchange,
            total_generation=total_generation
        )

    def get_available_filters(self) -> AvailableFiltersResponse:
        years_stmt = select(EnergyBalance.year).distinct().order_by(EnergyBalance.year.desc())
        years = self.session.exec(years_stmt).all()

        subsystems_stmt = select(EnergyBalance.subsystem).distinct().order_by(EnergyBalance.subsystem)
        subsystems = self.session.exec(subsystems_stmt).all()

        return AvailableFiltersResponse(
            years=list(years),
            subsystems=list(subsystems)
        )
