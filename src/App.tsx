import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ResearchSite } from "./features/sites/types";
import {
  getSites,
  getIssues,
  getActivities,
  acknowledgeIssue,
  studies as mockStudies,
} from "./mocks/mockApi";
import { getRiskLevel } from "./utils/metrics";
import { Header } from "./components/ui/Header";
import { KPIStrip } from "./components/ui/KPIStrip";
import { SiteFilters } from "./components/SiteFilters";
import { SiteTable } from "./components/SiteTable";
import { SiteDetailsDrawer } from "./components/SiteDetailsDrawer";
import type { SiteFilters as SiteFiltersType, SiteSort } from "./utils/filters";

const EMPTY_FILTERS: SiteFiltersType = {
  search: "",
  studyId: "",
  riskLevel: "",
};

export default function App() {
  const queryClient = useQueryClient();
  const [selectedStudyId, setSelectedStudyId] = useState("");
  const [filters, setFilters] = useState<SiteFiltersType>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SiteSort>({
    field: "enrollmentProgress",
    direction: "desc",
  });
  const [selectedSite, setSelectedSite] = useState<ResearchSite | null>(null);

  const {
    data: sites,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["sites"],
    queryFn: getSites,
  });

  const { data: issues, isLoading: isLoadingIssues } = useQuery({
    queryKey: ["issues", selectedSite?.id],
    queryFn: () => getIssues(selectedSite!.id),
    enabled: !!selectedSite,
  });

  const { data: activities, isLoading: isLoadingActivities } = useQuery({
    queryKey: ["activities", selectedSite?.id],
    queryFn: () => getActivities(selectedSite!.id),
    enabled: !!selectedSite,
  });

  const acknowledgeMutation = useMutation({
    mutationFn: acknowledgeIssue,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["issues", selectedSite?.id] });
      queryClient.invalidateQueries({
        queryKey: ["activities", selectedSite?.id],
      });
      queryClient.invalidateQueries({ queryKey: ["sites"] });
    },
  });

  const scopedSites = useMemo(() => {
    if (!sites) return [];
    return selectedStudyId
      ? sites.filter((s) => s.studyId === selectedStudyId)
      : sites;
  }, [sites, selectedStudyId]);

  const kpis = useMemo(() => {
    if (!sites) return null;
    return {
      activeStudies: new Set(sites.map((s) => s.studyId)).size,
      totalSites: scopedSites.length,
      atRiskSites: scopedSites.filter(
        (s) =>
          getRiskLevel(
            s.enrollment.enrolled,
            s.enrollment.target,
            s.overdueVisits,
          ) === "High",
      ).length,
      overdueVisits: scopedSites.reduce((sum, s) => sum + s.overdueVisits, 0),
      openQueries: scopedSites.reduce((sum, s) => sum + s.openQueries, 0),
    };
  }, [sites, scopedSites]);

  const kpiItems = [
    { label: "Active Studies", value: kpis?.activeStudies ?? 0 },
    { label: "Research Sites", value: kpis?.totalSites ?? 0 },
    { label: "At-Risk Sites", value: kpis?.atRiskSites ?? 0, emphasis: true },
    { label: "Open Queries", value: kpis?.openQueries ?? 0 },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface">
        <Header
          studies={mockStudies}
          selectedStudyId={selectedStudyId}
          onStudyChange={setSelectedStudyId}
        />
        <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <PageHeading />
          <KPIStrip items={kpiItems} />
          <div className="bg-surface-raised border-b border-divider">
            <SiteTable
              sites={[]}
              filters={filters}
              onFiltersChange={setFilters}
              sort={sort}
              onSortChange={setSort}
              onRowClick={setSelectedSite}
              isLoading={true}
              error={null}
              onRetry={() => refetch()}
            />
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="text-center px-6">
          <p className="text-error mb-4">Error: {(error as Error).message}</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover text-sm font-medium transition-colors duration-(--transition-fast)">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <Header
        studies={mockStudies}
        selectedStudyId={selectedStudyId}
        onStudyChange={setSelectedStudyId}
      />
      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <PageHeading />
        <KPIStrip items={kpiItems} />

        <div className="bg-surface-raised border-b border-divider">
          <SiteFilters
            filters={filters}
            onChange={setFilters}
            studies={mockStudies.map((s) => ({ id: s.id, name: s.name }))}
            onClear={() => setFilters(EMPTY_FILTERS)}
          />
        </div>

        <SiteTable
          sites={scopedSites}
          filters={filters}
          onFiltersChange={setFilters}
          sort={sort}
          onSortChange={setSort}
          onRowClick={setSelectedSite}
          isLoading={false}
          error={null}
          onRetry={() => refetch()}
        />

        <SiteDetailsDrawer
          site={selectedSite}
          onClose={() => setSelectedSite(null)}
          issues={issues ?? []}
          activities={activities ?? []}
          isLoadingIssues={isLoadingIssues}
          isLoadingActivities={isLoadingActivities}
          onAcknowledge={acknowledgeMutation.mutate}
          isAcknowledging={acknowledgeMutation.isPending}
        />
      </main>
    </div>
  );
}

function PageHeading() {
  return (
    <div className="pb-6 pt-8">
      <h2 className="text-xl font-semibold tracking-tight text-text-primary">
        Operations Dashboard
      </h2>
      <p className="mt-1 text-sm text-text-secondary">
        Monitor site performance and operational risks across studies.
      </p>
    </div>
  );
}
