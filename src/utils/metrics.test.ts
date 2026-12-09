import { describe, it, expect } from 'vitest';
import { getEnrollmentProgress, getRiskLevel } from './metrics';

describe('getEnrollmentProgress', () => {
  it('returns 38 for 38/100', () => {
    expect(getEnrollmentProgress(38, 100)).toBe(38);
  });

  it('returns 0 for target <= 0', () => {
    expect(getEnrollmentProgress(10, 0)).toBe(0);
    expect(getEnrollmentProgress(10, -5)).toBe(0);
  });

  it('rounds to nearest whole percent', () => {
    expect(getEnrollmentProgress(1, 3)).toBe(33);
    expect(getEnrollmentProgress(2, 3)).toBe(67);
  });
});

describe('getRiskLevel', () => {
  it('returns High when enrollment progress is below 50%', () => {
    expect(getRiskLevel(38, 100, 0)).toBe('High');
  });

  it('returns High when overdue visits are 5 or more', () => {
    expect(getRiskLevel(80, 100, 5)).toBe('High');
  });

  it('returns Medium when enrollment progress is between 50% and 69%', () => {
    expect(getRiskLevel(60, 100, 0)).toBe('Medium');
  });

  it('returns Medium when overdue visits are 3 or 4', () => {
    expect(getRiskLevel(80, 100, 3)).toBe('Medium');
    expect(getRiskLevel(80, 100, 4)).toBe('Medium');
  });

  it('returns Low when progress is at least 70% and overdue visits are under 3', () => {
    expect(getRiskLevel(80, 100, 2)).toBe('Low');
    expect(getRiskLevel(100, 100, 0)).toBe('Low');
  });
});
