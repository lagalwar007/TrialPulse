import type { RiskLevel } from "../../features/sites/types";

const styles: Record<RiskLevel, string> = {
  Low: "bg-risk-low-bg text-risk-low",
  Medium: "bg-risk-medium-bg text-risk-medium",
  High: "bg-risk-high-bg text-risk-high",
};

const dots: Record<RiskLevel, string> = {
  Low: "bg-risk-low",
  Medium: "bg-risk-medium",
  High: "bg-risk-high",
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${styles[level]}`}>
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${dots[level]}`}
      />
      {level}
    </span>
  );
}
