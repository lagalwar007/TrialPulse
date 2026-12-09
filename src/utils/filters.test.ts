import { describe, it, expect } from 'vitest';
import { filterSites, sortSites } from './filters';
import type { ResearchSite } from '../features/sites/types';

const mockSites: ResearchSite[] = [
  {
    id: 'SITE-001',
    studyId: 'ST-001',
    name: 'Mumbai Research Center',
    city: 'Mumbai',
    investigator: 'Dr. Amit Sharma',
    enrollment: { target: 100, enrolled: 82 },
    openQueries: 4,
    overdueVisits: 1,
    riskLevel: 'Low',
  },
  {
    id: 'SITE-002',
    studyId: 'ST-001',
    name: 'Pune Clinical Institute',
    city: 'Pune',
    investigator: 'Dr. Neha Patil',
    enrollment: { target: 100, enrolled: 38 },
    openQueries: 14,
    overdueVisits: 6,
    riskLevel: 'High',
  },
  {
    id: 'SITE-003',
    studyId: 'ST-002',
    name: 'Delhi Research Hospital',
    city: 'Delhi',
    investigator: 'Dr. Rahul Mehta',
    enrollment: { target: 80, enrolled: 64 },
    openQueries: 8,
    overdueVisits: 2,
    riskLevel: 'Low',
  },
];

describe('filterSites', () => {
  it('filters by search term matching site name', () => {
    const result = filterSites(mockSites, { search: 'Pune', studyId: '', riskLevel: '' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('SITE-002');
  });

  it('filters by search term matching site id', () => {
    const result = filterSites(mockSites, { search: 'SITE-003', studyId: '', riskLevel: '' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('SITE-003');
  });

  it('filters by study id', () => {
    const result = filterSites(mockSites, { search: '', studyId: 'ST-002', riskLevel: '' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('SITE-003');
  });

  it('filters by risk level', () => {
    const result = filterSites(mockSites, { search: '', studyId: '', riskLevel: 'High' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('SITE-002');
  });

  it('combines multiple filters', () => {
    const result = filterSites(mockSites, { search: '', studyId: 'ST-001', riskLevel: 'Low' });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('SITE-001');
  });

  it('returns all sites when no filters are set', () => {
    const result = filterSites(mockSites, { search: '', studyId: '', riskLevel: '' });
    expect(result).toHaveLength(3);
  });
});

describe('sortSites', () => {
  it('sorts by enrollment progress descending', () => {
    const result = sortSites(mockSites, { field: 'enrollmentProgress', direction: 'desc' });
    expect(result[0].id).toBe('SITE-001');
    expect(result[2].id).toBe('SITE-002');
  });

  it('sorts by enrollment progress ascending', () => {
    const result = sortSites(mockSites, { field: 'enrollmentProgress', direction: 'asc' });
    expect(result[0].id).toBe('SITE-002');
  });

  it('sorts by open queries descending', () => {
    const result = sortSites(mockSites, { field: 'openQueries', direction: 'desc' });
    expect(result[0].id).toBe('SITE-002');
  });

  it('sorts by name ascending', () => {
    const result = sortSites(mockSites, { field: 'name', direction: 'asc' });
    expect(result[0].id).toBe('SITE-003');
  });
});
