import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { GenerationMixDataPoint } from '../../types/energy';

interface ChartProps {
  data: GenerationMixDataPoint[];
}

export function GenerationMixChart({ data }: ChartProps) {
  return (
    <div className="bg-bg-card border border-border rounded-lg p-5 h-[350px] shadow-sm flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-text-primary text-sm font-semibold uppercase tracking-wide">
          Mix Energético (MWmed)
        </h3>
        <div className="flex space-x-4">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]" />
            <span className="text-[11px] text-text-secondary font-bold uppercase">Hidráulica</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f97316]" />
            <span className="text-[11px] text-text-secondary font-bold uppercase">Térmica</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#06b6d4]" />
            <span className="text-[11px] text-text-secondary font-bold uppercase">Eólica</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]" />
            <span className="text-[11px] text-text-secondary font-bold uppercase">Solar</span>
          </div>
        </div>
      </div>
      <div className="flex-grow w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorHydraulic" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorThermal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorWind" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#eab308" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#eab308" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="date_label"
              stroke="#94a3b8"
              tick={{ fontSize: 11 }}
              tickMargin={12}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => {
                const parts = value.split('-');
                if (parts.length < 2) return value;
                const [y, m] = parts;
                return `${m}/${y.substring(2)}`;
              }}
            />
            <YAxis
              stroke="#94a3b8"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip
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
              labelFormatter={(label) => {
                const parts = label.split('-');
                if (parts.length < 2) return label;
                const [y, m] = parts;
                  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
                  return `${monthNames[parseInt(m) - 1]} / ${y}`;
              }}
              formatter={(value: any) => [`${Math.round(value).toLocaleString('pt-BR')} MWmed`]}
            />
            <Area type="monotone" dataKey="thermal" stackId="1" stroke="#f97316" fill="url(#colorThermal)" name="Térmica" />
            <Area type="monotone" dataKey="wind" stackId="1" stroke="#06b6d4" fill="url(#colorWind)" name="Eólica" />
            <Area type="monotone" dataKey="photovoltaic" stackId="1" stroke="#eab308" fill="url(#colorSolar)" name="Solar" />
            <Area type="monotone" dataKey="hydraulic" stackId="1" stroke="#3b82f6" fill="url(#colorHydraulic)" name="Hidráulica" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
