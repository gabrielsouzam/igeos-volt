export interface GlobalKPIsResponse {
  total_hydraulic: number;
  total_thermal: number;
  total_wind: number;
  total_photovoltaic: number;
  total_load: number;
  total_interchange: number;
  total_generation: number;
}

export interface GenerationMixDataPoint {
  date_label: string;
  hydraulic: number;
  thermal: number;
  wind: number;
  photovoltaic: number;
}

export interface GenerationMixResponse {
  data: GenerationMixDataPoint[];
}

export interface SubsystemComparisonDataPoint {
  subsystem: string;
  generation: number;
  load: number;
  interchange: number;
}

export interface SubsystemComparisonResponse {
  data: SubsystemComparisonDataPoint[];
}

export interface SubsystemCostEstimate {
  subsystem: string;
  thermal_generation: number;
  estimated_cost_brl: number;
}

export interface CostEstimateResponse {
  period: string;
  reference_cvu: number;
  disclaimer: string;
  subsystems: SubsystemCostEstimate[];
  total_estimated_cost_brl: number;
}

export interface AvailableFiltersResponse {
  years: number[];
  subsystems: string[];
}

export interface MetricAnomaly {
  label: string;
  value: number;
  description: string;
}

export interface InsightsResponse {
  renewables_yoy_growth_percent: number | null;
  highest_thermal_dispatch_month: MetricAnomaly | null;
  net_importer_subsystem: string | null;
}
