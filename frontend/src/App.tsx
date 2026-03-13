import { useState } from 'react';
import useSWR from 'swr';
import { Header, HeaderFilters } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { energyService } from './services/energy_service';

function App() {
  const [filters, setFilters] = useState<HeaderFilters>({ year: 'all' });

  const { data: availableFilters } = useSWR('filters', () => energyService.getFilters());

  const handleFilterChange = (newFilters: HeaderFilters) => {
    setFilters(newFilters);
  };

  const activeFilters = {
    year: filters.year === 'all' ? null : parseInt(filters.year)
  };

  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary">
      <Header
        filters={filters}
        availableYears={availableFilters?.years || []}
        onFilterChange={handleFilterChange}
      />

      <main>
        <Dashboard filters={activeFilters} />
      </main>
    </div>
  );
}

export default App;

