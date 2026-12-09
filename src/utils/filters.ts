import type { ResearchSite, RiskLevel } from '../features/sites/types';

export type { RiskLevel };
import { getEnrollmentProgress } from './metrics';

export interface SiteFilters {
  search: string;
  studyId: string;
  riskLevel: RiskLevel | '';
}

export interface SiteSort {
  field: 'enrollmentProgress' | 'openQueries' | 'name';
  direction: 'asc' | 'desc';
}

export function filterSites(sites: ResearchSite[], filters: SiteFilters): ResearchSite[] {
  return sites.filter((site) => {
    if (filters.search && !site.name.toLowerCase().includes(filters.search.toLowerCase()) && !site.id.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    if (filters.studyId && site.studyId !== filters.studyId) return false;
    if (filters.riskLevel && site.riskLevel !== filters.riskLevel) return false;
    return true;
  });
}

export function sortSites(sites: ResearchSite[], sort: SiteSort): ResearchSite[] {
  const dir = sort.direction === 'asc' ? 1 : -1;
  return [...sites].sort((a, b) => {
    let valA: number | string;
    let valB: number | string;
    if (sort.field === 'enrollmentProgress') {
      valA = getEnrollmentProgress(a.enrollment.enrolled, a.enrollment.target);
      valB = getEnrollmentProgress(b.enrollment.enrolled, b.enrollment.target);
    } else if (sort.field === 'openQueries') {
      valA = a.openQueries;
      valB = b.openQueries;
    } else {
      valA = a.name;
      valB = b.name;
    }
    if (valA > valB) return dir;
    if (valA < valB) return -dir;
    return 0;
  });
}
