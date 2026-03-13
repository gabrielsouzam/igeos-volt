import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { CostEstimateResponse } from '../../types/energy';

interface ChartProps {
  data: CostEstimateResponse | null;
}

export function CostEstimateChart({ data }: ChartProps) {
  if (!data || !data.subsystems || data.subsystems.length === 0) {
    return (
      <div className="bg-bg-card border border-border rounded-lg p-5 h-[350px] flex items-center justify-center">
        <p className="text-text-muted">Sem dados de estimativa de custo.</p>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    if (value >= 1_000_000_000) {
      return `R$ ${(value / 1_000_000_000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} Bi`;
    }
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="bg-bg-card border border-border rounded-lg p-5 h-[350px] shadow-sm flex flex-col relative group">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-text-primary text-sm font-semibold uppercase tracking-wide">
          Estimativa de Custos (Térmicas)
        </h3>
        <div className="text-right">
          <p className="text-xs text-text-muted">Est. Total</p>
          <p className="text-lg font-bold text-danger">
            {formatCurrency(data.total_estimated_cost_brl)}
          </p>
        </div>
      </div>

      <div className="flex-grow w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data.subsystems} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="subsystem"
              stroke="#94a3b8"
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
            />
            <YAxis
              yAxisId="left"
              stroke="#94a3b8"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => {
                if (value >= 1_000_000_000) return `R$ ${(value / 1_000_000_000).toFixed(1)}B`;
                return `R$ ${value / 1_000_000}M`;
              }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#f97316"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `${value / 1000}k MW`}
            />

            <Tooltip
              cursor={{ fill: '#1a2332' }}
              contentStyle={{ 
                backgroundColor: '#1a2332', 
                borderColor: '#334155', 
                borderRadius: '10px', 
                color: '#f1f5f9',
                padding: '12px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
              }}
              itemStyle={{ fontSize: '13px', padding: '2px 0' }}
              labelStyle={{ color: '#fff', marginBottom: '10px', fontSize: '15px', fontWeight: '800' }}
              formatter={(value: any, name: any) => {
                if (name === "Custo Estimado") {
                  if (value >= 1_000_000_000) {
                    return [`R$ ${(value / 1_000_000_000).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} Bi`, name];
                  }
                  return [`R$ ${(value).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}`, name];
                }
                return [`${Math.round(parseFloat(value)).toLocaleString('pt-BR')} MWmed`, name];
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />

            <Bar yAxisId="left" dataKey="estimated_cost_brl" fill="#ef4444" radius={[4, 4, 0, 0]} name="Custo Estimado" barSize={40} />
            <Line yAxisId="right" type="monotone" dataKey="thermal_generation" stroke="#f97316" strokeWidth={3} dot={{ r: 4 }} name="Geração Térmica" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
