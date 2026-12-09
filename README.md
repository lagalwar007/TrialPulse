# TrialPulse — Clinical Trial Operations Monitor

A React + TypeScript dashboard for Clinical Operations Managers to monitor research site performance, enrollment progress, overdue visits, unresolved data queries, and operational risks across clinical trials.

---

## Executive Summary

**TrialPulse** is a React + TypeScript dashboard built for Clinical Operations Managers to monitor research site performance across clinical trials. It consolidates enrollment progress, operational risks, overdue visits, and unresolved data queries into a single actionable workspace.

**Built for:** Frontend Engineer Technical Assessment
**Stack:** React 18, TypeScript (strict), Vite, Tailwind CSS v4, TanStack Query v5, Lucide React, Vitest + React Testing Library
**Architecture:** Feature-oriented, server-state-first with TanStack Query, derived state via pure functions

---

## Problem Statement

Pharmaceutical companies run clinical studies across dozens of hospitals/research sites. Clinical Operations Managers need to:

1. Identify sites falling behind enrollment targets
2. Spot operational issues (overdue visits, unresolved data queries)
3. Take follow-up action before study milestones are impacted
4. Coordinate across multiple studies simultaneously

**Before TrialPulse:** Information scattered across reports and spreadsheets → difficult to spot risks, coordinate follow-up
**After TrialPulse:** Single workspace with real-time KPIs, filterable site table, detail drawer with issue acknowledgment workflow

---

## User

**Primary user:** Clinical Operations Manager

**Primary goal:** Identify research sites falling behind and take follow-up action before study milestones are affected.

---

## Features

- **Operations Dashboard** — KPI cards: Active Studies, Research Sites, At-Risk Sites, Open Data Queries
- **Site Performance Table** — Searchable, filterable (by study, risk level), sortable (enrollment progress, open queries)
- **Site Detail Drawer** — Enrollment metrics, operational metrics, operational issues, activity history
- **Issue Acknowledgement** — Change issue status from Open → Acknowledged, records activity event, updates UI
- **Loading / Empty / Error States** — Skeletons, helpful messages with retry/clear actions
- **Responsive Design** — Mobile-first: stacked KPIs, horizontal table scroll, full-screen drawer <640px
- **Accessibility** — Semantic HTML, keyboard navigation, focus management, ARIA labels, color + text risk indicators

---

## Tech Stack

- **React 18** + **TypeScript** (strict)
- **Vite** — fast dev/build
- **Tailwind CSS v4** — utility-first styling via `@tailwindcss/vite`
- **TanStack Query v5** — server state, caching, mutations
- **Lucide React** — icons
- **Vitest** + **React Testing Library** — unit/integration tests
- **jsdom** — test environment

---

## Architecture

```
src/
├── components/           # Shared UI components
│   ├── Header.tsx
│   ├── KPICard.tsx
│   ├── SiteTable.tsx
│   ├── SiteFilters.tsx
│   ├── SiteDetailsDrawer.tsx
│   ├── RiskBadge.tsx
│   ├── LoadingSkeleton.tsx
│   ├── EmptyState.tsx
│   ├── ErrorState.tsx
│   └── ErrorBoundary.tsx
├── features/
│   └── sites/
│       ├── types.ts      # Domain types (Study, ResearchSite, OperationalIssue, ActivityEvent)
│       └── hooks/
│           └── useSites.ts   # (future) custom hook for site queries
├── mocks/
│   ├── data.json         # Synthetic studies, sites, issues, activities
│   └── mockApi.ts        # In-memory repo + async functions with simulated latency
├── utils/
│   ├── metrics.ts        # getEnrollmentProgress, getRiskLevel (pure, tested)
│   └── filters.ts        # filterSites, sortSites (pure, tested)
├── test/
│   └── setup.tsx         # Vitest + RTL setup, lucide-react mocks
├── App.tsx               # Main app, queries, mutations, state
├── main.tsx              # Entry point, QueryClientProvider, ErrorBoundary
└── index.css             # Tailwind v4 import, focus-visible, scrollbar styles
```

---

### State Management

| State Type     | Approach                   | Example                                         |
| -------------- | -------------------------- | ----------------------------------------------- |
| Server state   | TanStack Query v5          | Sites, issues, activities                       |
| Local UI state | React `useState`           | Selected site, drawer visibility, filters, sort |
| Derived state  | Pure functions / `useMemo` | KPIs, filtered/sorted sites                     |

No Redux or Zustand — React local state + TanStack Query is sufficient for this scope.'

---

### Data Flow

```
User Action (click row)
       │
       ▼
App.tsx: setSelectedSite(site)
       │
       ├──► useQuery(['issues', siteId]) ──► mockApi.getIssues(siteId)
       │
       ├──► useQuery(['activities', siteId]) ──► mockApi.getActivities(siteId)
       │
       ▼
SiteDetailsDrawer renders with issues + activities
       │
User clicks "Acknowledge"
       │
       ▼
acknowledgeMutation.mutate(issueId)
       │
       ▼
mockApi.acknowledgeIssue(issueId)  // Updates in-memory issues[], pushes ActivityEvent
       │
       ▼
onSuccess: queryClient.invalidateQueries(['issues', siteId], ['activities', siteId], ['sites'])
       │
       ▼
React Query refetches → Drawer re-renders with updated status + new activity
       │
       ▼
Dashboard KPIs recalc from fresh sites data
```

---

### How the Mutation Updates Data & UI

1. User clicks **Acknowledge** → `acknowledgeMutation.mutate(issueId)` fires
2. TanStack Query calls `acknowledgeIssue(issueId)` (400ms simulated latency)
3. Mock API updates in-memory `issues` array: `issue.status = 'Acknowledged'`
4. Mock API pushes new `ActivityEvent` to `activities` array
5. Mutation `onSuccess` runs → `queryClient.invalidateQueries({ queryKey: ['issues', siteId] })` + `['activities', siteId]` + `['sites']`
6. React Query refetches invalidated queries → drawer re-renders with updated issue status + new activity
7. Dashboard KPIs recalc from fresh `sites` data

---

### Mock API

- In-memory mutable repository (`mockApi.ts`) — enables demo persistence without backend
- Simulated latency: 700ms fetch sites, 300ms issues/activities, 400ms acknowledge mutation
- Mutation updates repo, invalidates relevant query caches

---

## Design System (From DESIGN.md)

### Palette — Clinical, Calm, Swiss

| Token          | Value                 | Use                           |
| -------------- | --------------------- | ----------------------------- |
| Surface        | `#FAFAF9`             | Warm off-white background     |
| Text Primary   | `#0F172A`             | Near-black, high contrast     |
| Text Secondary | `#475569`             | Supporting text               |
| Primary (Teal) | `#0D9488`             | Actions, focus, progress fill |
| Risk High      | `#B91C1C` + `#FEF2F2` | Red-700 on red-50             |
| Risk Medium    | `#B45309` + `#FFFBEB` | Amber-700 on amber-50         |
| Risk Low       | `#166534` + `#F0FDF4` | Green-700 on green-50         |

**Color never alone:** Risk = color + text label + icon dot (accessibility)

---

### Typography — Inter Variable

| Token        | Size | Weight | Use                          |
| ------------ | ---- | ------ | ---------------------------- |
| `--text-xs`  | 12px | 500    | Labels, chips, timestamps    |
| `--text-sm`  | 14px | 400    | Body, table cells, inputs    |
| `--text-lg`  | 18px | 500    | Section headings, KPI values |
| `--text-xl`  | 24px | 600    | Page title                   |
| `--text-2xl` | 36px | 700    | KPI numerals (hero)          |

**Numerals:** `tabular-nums` on all data — columns align

---

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run tests
npm test

# Production build
npm run build

# Preview production build
npm run preview
```

## Key Decisions & Tradeoffs

| Decision                               | Rationale                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------------- |
| **Right-side drawer (not page)**       | Preserves dashboard context — manager compares sites without navigation loss |
| **TanStack Query over SWR**            | Richer mutation API, devtools, cache invalidation pattern scales             |
| **Derived risk in `utils/metrics.ts`** | Single source of truth — table, KPIs, filters all use `getRiskLevel`         |
| **In-memory mock repo**                | Enables demo mutation persistence; swap to real API layer unchanged          |
| **Tailwind v4 via Vite plugin**        | Zero config, fast, modern utility-first CSS                                  |
| **Feature-oriented structure**         | Colocates domain logic; scales if features grow                              |

## Testing

```bash
npm test
```

**Coverage (high-value tests per spec):**

| Test                         | Scenario                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------ |
| `metrics.test.ts`            | Enrollment calculation, risk classification rules                                          |
| `filters.test.ts`            | Search, study filter, risk filter, sort (progress, queries, name)                          |
| `SiteDetailsDrawer.test.tsx` | Renders site data, acknowledge button fires mutation, acknowledged state shown, ESC closes |

## Future Improvements

| Improvement                                | Effort | Value                  |
| ------------------------------------------ | ------ | ---------------------- |
| Enrollment progress chart (Recharts)       | Medium | Visual trend analysis  |
| Activity timeline with richer event types  | Low    | Better audit trail     |
| Simulated live updates (WebSocket/polling) | Medium | Real-time feel         |
| Export filtered site records (CSV)         | Low    | Reporting workflow     |
| Real backend integration                   | High   | Production readiness   |
| Role-based access control                  | High   | Enterprise requirement |
| Multi-study reporting                      | Medium | Portfolio view         |
