import { api } from '../lib/axios';
import {
  GlobalKPIsResponse,
  AvailableFiltersResponse,
  GenerationMixResponse,
  SubsystemComparisonResponse,
  CostEstimateResponse,
  InsightsResponse
} from '../types/energy';

export interface EnergyFilters {
  year?: number | null;
  month?: number | null;
}

export const energyService = {
  getKPIs: async (filters?: EnergyFilters): Promise<GlobalKPIsResponse> => {
    const response = await api.get('/energy/kpis', { params: filters });
    return response.data;
  },

  getFilters: async (): Promise<AvailableFiltersResponse> => {
    const response = await api.get('/energy/filters');
    return response.data;
  },

  getGenerationMix: async (filters?: EnergyFilters): Promise<GenerationMixResponse> => {
    const response = await api.get('/energy/generation-mix', { params: { year: filters?.year } });
    return response.data;
  },

  getSubsystemsComparison: async (filters?: EnergyFilters): Promise<SubsystemComparisonResponse> => {
    const response = await api.get('/energy/subsystems-comparison', { params: { year: filters?.year } });
    return response.data;
  },

  getCostEstimate: async (filters?: EnergyFilters): Promise<CostEstimateResponse> => {
    const response = await api.get('/energy/cost-estimate', { params: filters });
    return response.data;
  },

  getInsights: async (filters?: EnergyFilters): Promise<InsightsResponse> => {
    const response = await api.get('/energy/insights', { params: { year: filters?.year } });
    return response.data;
  }
};
