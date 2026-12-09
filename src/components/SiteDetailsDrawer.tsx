import { useEffect, useRef } from "react";
import { X, CheckCircle, Clock, ExternalLink } from "lucide-react";
import type {
  ResearchSite,
  OperationalIssue,
  ActivityEvent,
} from "../features/sites/types";
import { getEnrollmentProgress, getRiskLevel } from "../utils/metrics";
import { RiskBadge } from "./ui/RiskBadge";

interface SiteDetailsDrawerProps {
  site: ResearchSite | null;
  onClose: () => void;
  issues: OperationalIssue[];
  activities: ActivityEvent[];
  isLoadingIssues: boolean;
  isLoadingActivities: boolean;
  onAcknowledge: (issueId: string) => void;
  isAcknowledging: boolean;
}

export function SiteDetailsDrawer({
  site,
  onClose,
  issues,
  activities,
  isLoadingIssues,
  isLoadingActivities,
  onAcknowledge,
  isAcknowledging,
}: SiteDetailsDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!site) return;
    previousActiveElement.current = document.activeElement as HTMLElement;
    drawerRef.current?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") trapFocus(e);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      previousActiveElement.current?.focus();
    };
  }, [site, onClose]);

  const trapFocus = (e: KeyboardEvent) => {
    const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable || focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!site) return null;

  const progress = getEnrollmentProgress(
    site.enrollment.enrolled,
    site.enrollment.target,
  );
  const risk = getRiskLevel(
    site.enrollment.enrolled,
    site.enrollment.target,
    site.overdueVisits,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title">
      <div
        className="fixed inset-0 bg-black/20 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={drawerRef}
        tabIndex={-1}
        className="relative w-full max-w-md lg:max-w-[480px] bg-surface-raised shadow-xl flex flex-col h-full ml-auto animate-slide-in-right">
        <div className="flex items-center justify-between px-6 py-4 border-b border-divider sticky top-0 bg-surface-raised z-10">
          <h2
            id="drawer-title"
            className="text-lg font-semibold tracking-tight text-text-primary">
            {site.name}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-text-muted hover:bg-divider hover:text-text-primary transition-colors duration-(--transition-fast)"
            aria-label="Close details">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          <section className="space-y-3 border-b border-divider pb-6">
            <h3 className="text-xs font-medium uppercase tracking-wide text-text-muted">
              Site Information
            </h3>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <dt className="text-text-muted">Site ID</dt>
                <dd className="tabular-nums font-medium text-text-primary mt-0.5">
                  {site.id}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">City</dt>
                <dd className="text-text-primary mt-0.5">{site.city}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Principal Investigator</dt>
                <dd className="text-text-primary mt-0.5">
                  {site.investigator}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Study</dt>
                <dd className="text-text-primary mt-0.5">{site.studyId}</dd>
              </div>
            </dl>
          </section>

          <section className="space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-wide text-text-muted">
              Enrollment
            </h3>
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-text-muted text-sm">Target</p>
                  <p className="tabular-nums text-xl font-bold text-text-primary">
                    {site.enrollment.target}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-text-muted text-sm">Enrolled</p>
                  <p className="tabular-nums text-xl font-bold text-text-primary">
                    {site.enrollment.enrolled}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-text-muted text-sm">Progress</p>
                  <p className="tabular-nums text-xl font-bold text-primary">
                    {progress}%
                  </p>
                </div>
              </div>
              <div
                className="h-2 bg-divider rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Enrollment progress ${progress}%`}>
                <div
                  className="h-full bg-primary rounded-full transition-all duration-(--transition-slow)"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </section>

          <section className="border-b border-divider pb-6">
            <h3 className="text-xs font-medium uppercase tracking-wide text-text-muted">
              Operational Metrics
            </h3>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center py-3 bg-divider/50 rounded-lg">
                <dt className="text-xs text-text-muted">Open Queries</dt>
                <dd className="tabular-nums text-2xl font-bold text-text-primary mt-1">
                  {site.openQueries}
                </dd>
              </div>
              <div className="text-center py-3 bg-divider/50 rounded-lg">
                <dt className="text-xs text-text-muted">Overdue Visits</dt>
                <dd className="tabular-nums text-2xl font-bold text-text-primary mt-1">
                  {site.overdueVisits}
                </dd>
              </div>
              <div className="text-center py-3 bg-divider/50 rounded-lg">
                <dt className="text-xs text-text-muted">Risk Level</dt>
                <dd className="mt-2">
                  <RiskBadge level={risk} />
                </dd>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium uppercase tracking-wide text-text-muted">
                Operational Issues
              </h3>
              <span className="text-xs text-text-muted">
                {issues.length} issue{issues.length !== 1 ? "s" : ""}
              </span>
            </div>
            {isLoadingIssues ? (
              <div className="space-y-4" aria-live="polite" aria-busy="true">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse-slow h-24 bg-divider/50 rounded-lg"
                  />
                ))}
              </div>
            ) : issues.length === 0 ? (
              <div className="text-center py-8">
                <ExternalLink
                  className="mx-auto h-8 w-8 text-text-muted mb-2"
                  aria-hidden="true"
                />
                <p className="text-sm text-text-secondary">
                  No operational issues.
                </p>
              </div>
            ) : (
              <ul className="space-y-3" role="list">
                {issues.map((issue) => (
                  <li
                    key={issue.id}
                    className="border border-divider rounded-lg p-4 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-text-primary">
                          {issue.title}
                        </h4>
                        <p className="text-sm text-text-secondary mt-1">
                          {issue.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
                          <span className="px-2 py-0.5 bg-divider rounded text-text-secondary">
                            {issue.type}
                          </span>
                          <RiskBadge level={issue.severity} />
                        </div>
                      </div>
                      {issue.status === "Open" && (
                        <button
                          onClick={() => onAcknowledge(issue.id)}
                          disabled={isAcknowledging}
                          className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap transition-colors duration-(--transition-fast) flex items-center gap-1.5">
                          {isAcknowledging ? (
                            <svg
                              className="animate-spin h-4 w-4"
                              viewBox="0 0 24 24"
                              aria-hidden="true">
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="none"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              />
                            </svg>
                          ) : (
                            <>
                              Acknowledge
                              <CheckCircle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </>
                          )}
                        </button>
                      )}
                      {issue.status === "Acknowledged" && (
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                          <CheckCircle className="h-4 w-4" aria-hidden="true" />
                          Acknowledged
                        </span>
                      )}
                      {issue.status === "Resolved" && (
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                          <CheckCircle className="h-4 w-4" aria-hidden="true" />
                          Resolved
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="border-t border-divider pt-6">
            <h3 className="text-xs font-medium uppercase tracking-wide text-text-muted">
              Activity History
            </h3>
            {isLoadingActivities ? (
              <div
                className="space-y-3 mt-4"
                aria-live="polite"
                aria-busy="true">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse-slow h-14 bg-divider/50 rounded-lg"
                  />
                ))}
              </div>
            ) : activities.length === 0 ? (
              <div className="text-center py-8">
                <Clock
                  className="mx-auto h-8 w-8 text-text-muted mb-2"
                  aria-hidden="true"
                />
                <p className="text-sm text-text-secondary">
                  No activity recorded.
                </p>
              </div>
            ) : (
              <ul className="space-y-3 mt-4" role="list">
                {activities.map((activity) => (
                  <li
                    key={activity.id}
                    className="flex items-start gap-3 text-sm">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-divider flex items-center justify-center">
                      {activity.action.includes("Acknowledged") ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Clock className="h-4 w-4 text-text-muted" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text-primary">
                        {activity.action}
                      </p>
                      <p className="text-text-secondary truncate">
                        {activity.description}
                      </p>
                      <p className="tabular-nums text-xs text-text-muted mt-1">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
