interface KPICardProps {
  label: string;
  value: number;
  unit?: string;
  percentage?: number;
  percentageLabel?: string;
  colorClass: string;
}

export function KPICard({ label, value, unit = "MWmed", percentage, percentageLabel, colorClass }: KPICardProps) {
  const formattedValue = value.toLocaleString('pt-BR', { maximumFractionDigits: 1 });

  return (
    <div className="bg-bg-card border border-border rounded-lg p-5 hover:bg-bg-card-hover transition-colors shadow-sm cursor-default relative overflow-hidden group">
      <div className={`absolute top-0 left-0 right-0 h-1 ${colorClass} opacity-80 group-hover:opacity-100 transition-opacity`} />

      <div className="flex flex-col h-full justify-between">
        <h3 className="text-text-secondary text-xs uppercase tracking-wider font-semibold mb-2">
          {label}
        </h3>

        <div className="flex items-baseline space-x-1 mb-2">
          <span className="text-2xl font-bold text-text-primary tracking-tight">
            {formattedValue}
          </span>
          <span className="text-text-muted text-xs ml-1">{unit}</span>
        </div>

        {percentage !== undefined && (
          <div className="flex items-center mt-auto">
            {percentageLabel ? (
              <span className="text-text-muted text-xs font-medium">
                {percentage.toFixed(1)}% {percentageLabel}
              </span>
            ) : (
              <span className={`text-xs px-1.5 py-0.5 rounded font-bold ${percentage >= 0 ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
                {percentage >= 0 ? '+' : ''}{percentage.toFixed(1)}%
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
