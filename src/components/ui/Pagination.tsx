import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize: number;
  totalItems: number;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  pageSize,
  totalItems,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50, 100],
}: PaginationProps) {
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const visiblePages = pages.filter((p) => {
    if (p === 1 || p === totalPages) return true;
    if (Math.abs(p - currentPage) <= 1) return true;
    return false;
  });

  const renderPageButton = (p: number) => (
    <button
      key={p}
      type="button"
      onClick={() => onPageChange(p)}
      className={`w-8 h-8 rounded-md text-sm font-medium transition-colors duration-(--transition-fast) ${
        p === currentPage
          ? 'bg-primary text-white'
          : 'text-text-secondary hover:bg-divider hover:text-text-primary'
      }`}
      aria-label={`Page ${p}`}
      aria-current={p === currentPage ? 'page' : undefined}
    >
      {p}
    </button>
  );

  return (
    <nav
      className="flex flex-col gap-4 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
      aria-label="Pagination"
    >
      <div className="flex items-center gap-2 text-sm text-text-secondary">
        <span className="font-medium tabular-nums">
          {start}–{end} of {totalItems}
        </span>
        {onPageSizeChange && (
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="rounded-md border border-border bg-surface-raised px-2 py-1 text-sm text-text-primary focus:border-primary focus:ring-2 focus:ring-primary-light focus:outline-none"
            aria-label="Items per page"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size} / page
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="p-1.5 rounded-md text-text-secondary hover:bg-divider hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors duration-(--transition-fast)"
          aria-label="First page"
        >
          <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-1.5 rounded-md text-text-secondary hover:bg-divider hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors duration-(--transition-fast)"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        {visiblePages.map((p, idx) => {
          if (idx > 0 && visiblePages[idx - 1] !== p - 1) {
            return (
              <span key={`ellipsis-${p}`} className="px-2 text-text-muted" aria-hidden="true">
                …
              </span>
            );
          }
          return renderPageButton(p);
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-1.5 rounded-md text-text-secondary hover:bg-divider hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors duration-(--transition-fast)"
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="p-1.5 rounded-md text-text-secondary hover:bg-divider hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors duration-(--transition-fast)"
          aria-label="Last page"
        >
          <ChevronsRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}