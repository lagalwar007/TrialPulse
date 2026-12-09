import { Search, X } from 'lucide-react';
import type { SiteFilters } from '../utils/filters';

interface SiteFiltersProps {
  filters: SiteFilters;
  onChange: (filters: SiteFilters) => void;
  studies: { id: string; name: string }[];
  onClear: () => void;
}

const riskOptions: { value: SiteFilters['riskLevel']; label: string }[] = [
  { value: '', label: 'All' },
  { value: 'High', label: 'High' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Low', label: 'Low' },
];

export function SiteFilters({ filters, onChange, studies, onClear }: SiteFiltersProps) {
  const hasActiveFilters = filters.search || filters.studyId || filters.riskLevel;

  return (
    <div className="bg-surface-raised border-b border-divider px-4 py-4 sm:px-6">
      <div className="mx-auto max-w-7xl flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 min-w-0 sm:flex-row sm:items-center">
          <label htmlFor="site-search" className="sr-only">
            Search sites
          </label>
          <div className="relative flex-1 min-w-0 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" aria-hidden="true" />
            <input
              id="site-search"
              type="search"
              value={filters.search}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
              placeholder="Search sites…"
              className="w-full rounded-md border border-border bg-surface-raised pl-10 pr-4 py-2 text-sm text-text-primary placeholder:text-text-muted transition-colors duration-(--transition-fast) hover:border-text-muted focus:border-primary focus:ring-2 focus:ring-primary-light focus:outline-none"
              aria-label="Search sites by name or ID"
            />
          </div>

          <select
            value={filters.studyId}
            onChange={(e) => onChange({ ...filters, studyId: e.target.value })}
            className="w-full rounded-md border border-border bg-surface-raised px-3 py-2 text-sm text-text-primary transition-colors duration-(--transition-fast) hover:border-text-muted focus:border-primary focus:ring-2 focus:ring-primary-light focus:outline-none sm:w-auto sm:min-w-[180px]"
            aria-label="Filter by study"
          >
            <option value="">All studies</option>
            {studies.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label="Filter by risk level">
            {riskOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ...filters, riskLevel: opt.value })}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-(--transition-fast) ${
                  filters.riskLevel === opt.value
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-surface text-text-secondary hover:bg-divider hover:text-text-primary'
                }`}
                aria-pressed={filters.riskLevel === opt.value}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-text-secondary bg-surface hover:bg-divider hover:text-text-primary transition-colors duration-(--transition-fast)"
              aria-label="Clear all filters"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
