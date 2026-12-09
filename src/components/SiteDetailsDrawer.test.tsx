import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SiteDetailsDrawer } from './SiteDetailsDrawer';
import type { ResearchSite, OperationalIssue, ActivityEvent } from '../features/sites/types';

const mockSite: ResearchSite = {
  id: 'SITE-002',
  studyId: 'ST-001',
  name: 'Pune Clinical Institute',
  city: 'Pune',
  investigator: 'Dr. Neha Patil',
  enrollment: { target: 100, enrolled: 38 },
  openQueries: 14,
  overdueVisits: 6,
  riskLevel: 'High',
};

const mockIssues: OperationalIssue[] = [
  {
    id: 'ISS-001',
    siteId: 'SITE-002',
    title: 'Delayed Site Reporting',
    description: 'Site has not submitted weekly enrollment reports',
    type: 'Enrollment',
    severity: 'High',
    status: 'Open',
    createdAt: '2026-11-15T10:00:00Z',
  },
];

const mockActivities: ActivityEvent[] = [
  {
    id: 'ACT-001',
    siteId: 'SITE-002',
    issueId: 'ISS-001',
    action: 'Issue Created',
    description: 'Delayed Site Reporting issue opened',
    timestamp: '2026-11-15T10:00:00Z',
  },
];

function renderDrawer(overrides: Partial<React.ComponentProps<typeof SiteDetailsDrawer>> = {}) {
  const props = {
    site: mockSite,
    onClose: vi.fn(),
    issues: mockIssues,
    activities: mockActivities,
    isLoadingIssues: false,
    isLoadingActivities: false,
    onAcknowledge: vi.fn(),
    isAcknowledging: false,
    ...overrides,
  };
  return { props, ...render(<SiteDetailsDrawer {...props} />) };
}

describe('SiteDetailsDrawer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing when no site is selected', () => {
    const { container } = renderDrawer({ site: null });
    expect(container).toBeEmptyDOMElement();
  });

  it('renders the site name and id', () => {
    renderDrawer();
    expect(screen.getByRole('heading', { name: 'Pune Clinical Institute' })).toBeInTheDocument();
    expect(screen.getByText('SITE-002')).toBeInTheDocument();
  });

  it('renders enrollment progress and operational metrics', () => {
    renderDrawer();
    expect(screen.getByText('38%')).toBeInTheDocument();
    expect(screen.getByText('14')).toBeInTheDocument();
    expect(screen.getByText('6')).toBeInTheDocument();
  });

  it('renders the open issue with an acknowledge button', () => {
    renderDrawer();
    expect(screen.getByText('Delayed Site Reporting')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /acknowledge/i })).toBeInTheDocument();
  });

  it('calls onAcknowledge with the issue id when acknowledge is clicked', () => {
    const { props } = renderDrawer();
    fireEvent.click(screen.getByRole('button', { name: /acknowledge/i }));
    expect(props.onAcknowledge).toHaveBeenCalledWith('ISS-001');
  });

  it('shows acknowledged status instead of the button for an acknowledged issue', () => {
    renderDrawer({
      issues: [{ ...mockIssues[0], status: 'Acknowledged' }],
    });
    expect(screen.queryByRole('button', { name: /acknowledge/i })).not.toBeInTheDocument();
    expect(screen.getByText(/Acknowledged/)).toBeInTheDocument();
  });

  it('closes on Escape key press', () => {
    const { props } = renderDrawer();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(props.onClose).toHaveBeenCalled();
  });

  it('renders activity history entries', () => {
    renderDrawer();
    expect(screen.getByText('Issue Created')).toBeInTheDocument();
  });
});
