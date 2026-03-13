import { Zap } from 'lucide-react';
import { FilterSelect } from '../shared/FilterSelect';

export interface HeaderFilters {
  year: string;
}

interface HeaderProps {
  filters: HeaderFilters;
  availableYears: number[];
  onFilterChange: (filters: HeaderFilters) => void;
}

export function Header({ filters, availableYears, onFilterChange }: HeaderProps) {

  const yearOptions = [
    { label: 'Todos os Anos', value: 'all' },
    ...availableYears.map(y => ({ label: y.toString(), value: y.toString() }))
  ];

  const handleYearChange = (val: string) => {
    onFilterChange({ ...filters, year: val });
  };

  return (
    <header className="sticky top-0 z-50 bg-bg-primary/90 backdrop-blur-md border-b border-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <div className="p-1.5 bg-accent/10 rounded-lg">
          <Zap className="text-accent h-5 w-5" />
        </div>
        <h1 className="text-lg font-bold tracking-wide text-text-primary">
          IGEOS <span className="text-accent font-medium">VOLT</span>
        </h1>
      </div>

      <div className="flex items-center space-x-6">
        <FilterSelect
          label="Período:"
          value={filters.year}
          options={yearOptions}
          onChange={handleYearChange}
          disabled={availableYears.length === 0}
        />
      </div>
    </header>
  );
};
