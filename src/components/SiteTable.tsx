import { useEffect, useMemo, useState } from "react";
import { ChevronUp, ChevronDown, ChevronRight } from "lucide-react";
import type { ResearchSite } from "../features/sites/types";
import { filterSites, sortSites, type SiteSort } from "../utils/filters";
import type { SiteFilters } from "../utils/filters";
import { getEnrollmentProgress, getRiskLevel } from "../utils/metrics";
import { RiskBadge } from "./ui/RiskBadge";
import { EmptyState } from "./ui/EmptyState";
import { ErrorState } from "./ui/ErrorState";
import { Pagination } from "./ui/Pagination";

const PAGE_SIZE_OPTIONS = [10, 25, 50];
const DEFAULT_PAGE_SIZE = 10;

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
  hideBelow?: "sm" | "md" | "lg" | "xl";
}

const columns: Column[] = [
  { key: "id", label: "Site ID", hideBelow: "sm" },
  { key: "name", label: "Site Name", sortable: true },
  { key: "studyId", label: "Study", hideBelow: "md" },
  { key: "enrollment", label: "Enrollment", hideBelow: "sm" },
  { key: "progress", label: "Progress", sortable: true, hideBelow: "sm" },
  {
    key: "openQueries",
    label: "Open Queries",
    sortable: true,
    hideBelow: "lg",
  },
  { key: "overdueVisits", label: "Overdue Visits", hideBelow: "xl" },
  { key: "riskLevel", label: "Risk" },
  { key: "action", label: "" },
];

const hideClasses: Record<NonNullable<Column["hideBelow"]>, string> = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
  xl: "hidden xl:table-cell",
};

interface SiteTableProps {
  sites: ResearchSite[];
  filters: SiteFilters;
  onFiltersChange: (filters: SiteFilters) => void;
  sort: SiteSort;
  onSortChange: (sort: SiteSort) => void;
  onRowClick: (site: ResearchSite) => void;
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
}

export function SiteTable({
  sites,
  filters,
  onFiltersChange,
  sort,
  onSortChange,
  onRowClick,
  isLoading,
  error,
  onRetry,
}: SiteTableProps) {
  const filtered = useMemo(() => filterSites(sites, filters), [sites, filters]);
  const sorted = useMemo(() => sortSites(filtered, sort), [filtered, sort]);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));

  // Reset to first page whenever the visible record set or page size changes.
  useEffect(() => {
    setCurrentPage(1);
  }, [
    filtered.length,
    pageSize,
    filters.search,
    filters.studyId,
    filters.riskLevel,
  ]);

  // Clamp when the record set shrinks below the current page.
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const pageStart = (currentPage - 1) * pageSize;
  const paged = sorted.slice(pageStart, pageStart + pageSize);

  const handleSort = (field: SiteSort["field"]) => {
    onSortChange({
      field,
      direction:
        sort.field === field && sort.direction === "asc" ? "desc" : "asc",
    });
  };

  const SortIcon = ({ field }: { field: SiteSort["field"] }) => {
    if (sort.field !== field)
      return <ChevronRight className="h-3.5 w-3.5 text-text-muted" />;
    return sort.direction === "asc" ? (
      <ChevronUp className="h-3.5 w-3.5 text-primary" />
    ) : (
      <ChevronDown className="h-3.5 w-3.5 text-primary" />
    );
  };

  if (isLoading) {
    return (
      <div className="bg-surface-raised overflow-x-auto">
        <table className="w-full sm:min-w-[800px]" role="grid">
          <thead className="bg-divider/50 sticky top-0 border-b border-divider">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-text-muted ${
                    col.hideBelow ? hideClasses[col.hideBelow] : ""
                  }`}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="border-b border-divider">
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-4 py-3 ${col.hideBelow ? hideClasses[col.hideBelow] : ""}`}>
                    <div className="h-4 w-24 bg-divider animate-pulse-slow rounded" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error.message} onRetry={onRetry} />;
  }

  if (sorted.length === 0) {
    return (
      <EmptyState
        message="No sites match the current filters."
        actionLabel="Clear filters"
        onAction={() =>
          onFiltersChange({ search: "", studyId: "", riskLevel: "" })
        }
      />
    );
  }

  return (
    <div className="bg-surface-raised">
      <div className="overflow-x-auto">
        <table className="w-full sm:min-w-[800px]" role="grid">
          <thead className="bg-divider/50 sticky top-0 border-b border-divider">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-text-muted ${
                    col.hideBelow ? hideClasses[col.hideBelow] : ""
                  } ${col.sortable ? "cursor-pointer select-none hover:text-text-primary" : ""}`}
                  onClick={
                    col.sortable
                      ? () => handleSort(col.key as SiteSort["field"])
                      : undefined
                  }>
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && (
                      <SortIcon field={col.key as SiteSort["field"]} />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-divider">
            {paged.map((site) => {
              const progress = getEnrollmentProgress(
                site.enrollment.enrolled,
                site.enrollment.target,
              );
              const risk = getRiskLevel(
                site.enrollment.enrolled,
                site.enrollment.target,
                site.overdueVisits,
              );

              return (
                <tr
                  key={site.id}
                  onClick={() => onRowClick(site)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onRowClick(site);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View details for ${site.name}`}
                  className="transition-colors duration-(--transition-fast) hover:bg-divider/50 cursor-pointer">
                  <td className="hidden sm:table-cell px-4 py-3">
                    <span className="tabular-nums text-sm font-medium text-text-primary">
                      {site.id}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-text-primary">
                        {site.name}
                      </p>
                      <p className="text-xs text-text-muted">
                        {site.city}
                        <span className="sm:hidden">
                          {" · "}
                          {site.enrollment.enrolled}/{site.enrollment.target}{" "}
                          enrolled
                        </span>
                      </p>
                    </div>
                  </td>
                  <td className="hidden md:table-cell px-4 py-3">
                    <span className="text-sm text-text-secondary">
                      {site.studyId}
                    </span>
                  </td>
                  <td className="hidden sm:table-cell px-4 py-3">
                    <span className="tabular-nums text-sm font-medium text-text-primary">
                      {site.enrollment.enrolled} / {site.enrollment.target}
                    </span>
                  </td>
                  <td className="hidden sm:table-cell px-4 py-3">
                    <div className="flex items-center gap-3 min-w-[140px]">
                      <div
                        className="flex-1 h-2 bg-divider rounded-full overflow-hidden"
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`Enrollment progress ${progress}%`}>
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-(--transition-slow)"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="tabular-nums text-sm font-medium text-text-primary w-10 text-right">
                        {progress}%
                      </span>
                    </div>
                  </td>
                  <td className="hidden lg:table-cell px-4 py-3">
                    <span className="tabular-nums text-sm font-medium text-text-primary">
                      {site.openQueries}
                    </span>
                  </td>
                  <td className="hidden xl:table-cell px-4 py-3">
                    <span className="tabular-nums text-sm font-medium text-text-primary">
                      {site.overdueVisits}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <RiskBadge level={risk} />
                  </td>
                  <td className="px-4 py-3">
                    <ChevronRight
                      className="h-4 w-4 text-text-muted"
                      aria-hidden="true"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        pageSize={pageSize}
        totalItems={sorted.length}
        onPageSizeChange={setPageSize}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
      />
    </div>
  );
}
