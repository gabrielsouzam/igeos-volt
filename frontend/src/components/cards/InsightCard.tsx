import { LucideIcon } from 'lucide-react';

interface InsightCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  description: string;
  type?: 'neutral' | 'success' | 'danger' | 'warning';
}

export function InsightCard({
  icon: Icon,
  title,
  value,
  description,
  type = 'neutral'
}: InsightCardProps) {

  const typeMap = {
    neutral: { bg: 'bg-accent/10', text: 'text-accent', border: 'border-accent/20' },
    success: { bg: 'bg-success/10', text: 'text-success', border: 'border-success/20' },
    danger: { bg: 'bg-danger/10', text: 'text-danger', border: 'border-danger/20' },
    warning: { bg: 'bg-warning/10', text: 'text-warning', border: 'border-warning/20' },
  };

  const style = typeMap[type];

  return (
    <div className={`bg-bg-surface border border-border rounded-lg p-5 flex flex-col justify-between hover:border-border-hover transition-colors`}>
      <div className="flex items-center space-x-3 mb-4">
        <div className={`p-2 rounded-md ${style.bg} ${style.text} border ${style.border}`}>
          <Icon size={18} />
        </div>
        <h4 className="font-semibold text-text-primary text-sm uppercase tracking-wide">
          {title}
        </h4>
      </div>
      <div className="mt-4">
        <span className="text-xl font-bold text-text-primary mb-2">
          {value}
        </span>
        <div className="text-text-secondary text-sm mt-2">
          {description}
        </div>
      </div>
    </div>
  );
};
