import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Rectangle
} from 'recharts';
import { SubsystemComparisonDataPoint } from '../../types/energy';

interface ChartProps {
  data: SubsystemComparisonDataPoint[];
}

function CustomXAxisTick({ x, y, payload }: any) {
  const parts = payload.value.split('/');
  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={16} textAnchor="middle" fill="#94a3b8" fontSize={11}>
        {parts.map((part: string, index: number) => (
          <tspan x={0} dy={index === 0 ? 0 : 14} key={index}>
            {part}
          </tspan>
        ))}
      </text>
    </g>
  );
}

export function SubsystemsChart({ data }: ChartProps) {
  return (
    <div className="bg-bg-card border border-border rounded-lg p-5 h-[350px] shadow-sm flex flex-col">
      <h3 className="text-text-primary text-sm font-semibold mb-4 uppercase tracking-wide">
        Produção vs. Demanda por Subsistema
      </h3>
      <div className="flex-grow w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="subsystem"
              stroke="#94a3b8"
              tick={<CustomXAxisTick />}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              interval={0}
            />
            <YAxis
              stroke="#94a3b8"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip
              cursor={{ fill: '#1a2332' }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                return (
                  <div className="bg-bg-card border border-border rounded-xl p-4 shadow-2xl">
                    <p className="text-white font-extrabold mb-3 text-sm uppercase tracking-wider">{label}</p>
                    {payload.map((item: any) => {
                      let color = item.fill;
                      let name = item.name;
                      if (item.dataKey === 'interchange') {
                        color = item.value >= 0 ? '#10b981' : '#ef4444';
                        name = item.value >= 0 ? 'Exporta (Excedente)' : 'Importa (Déficit)';
                      }
                      const formatted = Math.round(parseFloat(item.value)).toLocaleString('pt-BR');
                      return (
                        <p key={item.dataKey} style={{ color }} className="leading-6">
                          {name} : {formatted} MWmed
                        </p>
                      );
                    })}
                  </div>
                );
              }}
            />
            <Bar dataKey="generation" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Geração Total" />
            <Bar dataKey="load" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Carga" />
            <Bar
              dataKey="interchange"
              name="Intercâmbio Líquido"
              shape={(props: any) => {
                const { interchange } = props.payload;
                const fill = interchange >= 0 ? '#10b981' : '#ef4444';
                return <Rectangle {...props} fill={fill} radius={interchange >= 0 ? [4, 4, 0, 0] : [0, 0, 4, 4]} />;
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-4 pt-2 flex-wrap">
        {[
          { color: '#3b82f6', label: 'Geração Total' },
          { color: '#f59e0b', label: 'Carga' },
          { color: '#10b981', label: 'Intercâmbio: Exporta' },
          { color: '#ef4444', label: 'Intercâmbio: Importa' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
            <span className="text-text-muted text-xs">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
