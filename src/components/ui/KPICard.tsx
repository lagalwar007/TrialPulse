import { ReactNode } from 'react';

interface KPICardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
}

export function KPICard({ label, value, icon, trend = 'neutral' }: KPICardProps) {
  return (
    <div className="bg-surface-raised rounded-lg border border-border p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-text-muted">{label}</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
        </div>
        {icon && <div className="text-text-muted">{icon}</div>}
      </div>
      {trend !== 'neutral' && (
        <p className={`text-xs mt-2 ${trend === 'up' ? 'text-success' : 'text-error'}`}>
          {trend === 'up' ? '↑' : '↓'} vs last period
        </p>
      )}
    </div>
  );
}
