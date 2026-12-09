import type { RiskLevel } from '../features/sites/types';

export function getEnrollmentProgress(enrolled: number, target: number): number {
  if (target <= 0) return 0;
  return Math.round((enrolled / target) * 100);
}

export function getRiskLevel(enrolled: number, target: number, overdueVisits: number): RiskLevel {
  const progress = getEnrollmentProgress(enrolled, target);
  if (progress < 50 || overdueVisits >= 5) return 'High';
  if (progress < 70 || overdueVisits >= 3) return 'Medium';
  return 'Low';
}
