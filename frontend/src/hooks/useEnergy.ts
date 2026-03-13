import useSWR, { mutate } from 'swr';
import { energyService, EnergyFilters } from '../services/energy_service';

export function useEnergy(filters: EnergyFilters = {}) {
  const key = JSON.stringify(filters);

  const { data: kpis, error: kpisError, isLoading: kpisLoading } = useSWR(
    ['kpis', key],
    () => energyService.getKPIs(filters)
  );

  const { data: availableFilters, error: filtersError, isLoading: filtersLoading } = useSWR(
    'filters',
    () => energyService.getFilters()
  );

  const { data: generationMixRaw, error: mixError, isLoading: mixLoading } = useSWR(
    ['generation-mix', key],
    () => energyService.getGenerationMix(filters)
  );

  const { data: subsystemsRaw, error: subError, isLoading: subLoading } = useSWR(
    ['subsystems', key],
    () => energyService.getSubsystemsComparison(filters)
  );

  const { data: costEstimate, error: costError, isLoading: costLoading } = useSWR(
    ['cost-estimate', key],
    () => energyService.getCostEstimate(filters)
  );

  const { data: insights, error: insightsError, isLoading: insightsLoading } = useSWR(
    ['insights', key],
    () => energyService.getInsights(filters)
  );

  const refetch = () => {
    mutate(['kpis', key]);
    mutate('filters');
    mutate('generation-mix');
    mutate(['subsystems', key]);
    mutate(['cost-estimate', key]);
    mutate(['insights', key]);
  };

  return {
    loading: kpisLoading || filtersLoading || mixLoading || subLoading || costLoading || insightsLoading,
    error: (kpisError || filtersError || mixError || subError || costError || insightsError)?.message ?? null,
    kpis: kpis ?? null,
    availableFilters: availableFilters ?? null,
    generationMix: generationMixRaw?.data ?? [],
    subsystems: subsystemsRaw?.data ?? [],
    costEstimate: costEstimate ?? null,
    insights: insights ?? null,
    refetch,
  };
}

