import { useEnergy } from '../hooks/useEnergy';
import { EnergyFilters } from '../services/energy_service';
import { Loading, ErrorState } from '../components/shared/StateStates';
import { KPICard } from '../components/cards/KPICard';
import { InsightCard } from '../components/cards/InsightCard';
import { GenerationMixChart } from '../components/charts/GenerationMixChart';
import { SubsystemsChart } from '../components/charts/SubsystemChart';
import { CostEstimateChart } from '../components/charts/CostEstimateChart';
import { Leaf, Flame, Activity } from 'lucide-react';

interface DashboardProps {
  filters: EnergyFilters;
}

export function Dashboard({ filters }: DashboardProps) {
  const {
    loading,
    error,
    kpis,
    generationMix,
    subsystems,
    costEstimate,
    insights,
    refetch
  } = useEnergy(filters);

  if (loading) return <Loading message="Acessando o Operador Nacional do Sistema Elétrico..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!kpis) return null;

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <KPICard
          label="Hidráulica"
          value={kpis.total_hydraulic}
          colorClass="bg-energy-hydro"
          percentage={(kpis.total_hydraulic / kpis.total_generation) * 100}
          percentageLabel="do total"
        />
        <KPICard
          label="Térmica"
          value={kpis.total_thermal}
          colorClass="bg-energy-thermal"
          percentage={(kpis.total_thermal / kpis.total_generation) * 100}
          percentageLabel="do total"
        />
        <KPICard
          label="Eólica"
          value={kpis.total_wind}
          colorClass="bg-energy-wind"
          percentage={(kpis.total_wind / kpis.total_generation) * 100}
          percentageLabel="do total"
        />
        <KPICard
          label="Solar"
          value={kpis.total_photovoltaic}
          colorClass="bg-energy-solar"
          percentage={(kpis.total_photovoltaic / kpis.total_generation) * 100}
          percentageLabel="do total"
        />
        <KPICard label="Carga Total" value={kpis.total_load} colorClass="bg-border-hover" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <GenerationMixChart data={generationMix} />
        </div>

        <SubsystemsChart data={subsystems.map(s =>
          s.subsystem === 'SISTEMA INTERLIGADO NACIONAL'
            ? { ...s, subsystem: 'BRASIL (SIN)' }
            : s
        )} />
        <CostEstimateChart data={costEstimate} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InsightCard
          icon={Leaf}
          title="Renováveis (YoY)"
          value={insights?.renewables_yoy_growth_percent ? `${insights.renewables_yoy_growth_percent > 0 ? '+' : ''}${insights.renewables_yoy_growth_percent.toFixed(1)}%` : 'N/A'}
          description={filters.year ? `Crescimento em ${filters.year} vs. ${filters.year - 1}.` : 'Crescimento anual em geração Eólica e Solar.'}
          type={insights?.renewables_yoy_growth_percent && insights.renewables_yoy_growth_percent > 0 ? 'success' : 'neutral'}
        />
        <InsightCard
          icon={Flame}
          title="Anomalia Térmica"
          value={insights?.highest_thermal_dispatch_month?.label || 'N/A'}
          description={filters.year ? `Mês de pico térmico em ${filters.year}.` : 'Mês de maior custo e dependência de térmicas.'}
          type="warning"
        />
        <InsightCard
          icon={Activity}
          title="Dependência Energética"
          value={insights?.net_importer_subsystem || 'N/A'}
          description={filters.year ? `Maior importador líquido em ${filters.year}.` : 'Subsistema com maior intercâmbio/importação da rede.'}
          type="danger"
        />
      </div>

    </div>
  );
};
