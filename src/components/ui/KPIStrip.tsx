interface KPIStripProps {
  items: {
    label: string;
    value: string | number;
    detail?: string;
    emphasis?: boolean;
  }[];
}

export function KPIStrip({ items }: KPIStripProps) {
  return (
    <section aria-label="Portfolio summary" className="border-y border-divider bg-surface-raised">
      <div className="mx-auto max-w-7xl grid grid-cols-2 gap-x-6 gap-y-6 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:py-8">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1">
            <p className="text-xs font-medium uppercase tracking-wide text-text-muted">{item.label}</p>
            <p
              className={`tabular-nums text-2xl font-bold leading-tight ${
                item.emphasis ? 'text-primary' : 'text-text-primary'
              }`}
            >
              {item.value}
            </p>
            {item.detail && <p className="text-sm text-text-secondary">{item.detail}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
