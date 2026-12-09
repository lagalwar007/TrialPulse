import type { Study } from "../../features/sites/types";
import { ThemeToggle } from ".././ThemeToggle";

interface HeaderProps {
  studies: Study[];
  selectedStudyId: string;
  onStudyChange: (id: string) => void;
}

export function Header({
  studies,
  selectedStudyId,
  onStudyChange,
}: HeaderProps) {
  const activeStudy = studies.find((s) => s.id === selectedStudyId);

  return (
    <header className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:py-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary"
              />
              <h1 className="text-xl font-semibold tracking-tight text-text-primary">
                TrialPulse
              </h1>
            </div>
            <p className="mt-1 pl-5 text-sm text-text-secondary">
              Clinical trial operations monitor
              {activeStudy && (
                <>
                  {" · "}
                  <span className="tabular-nums text-text-primary">
                    {activeStudy.name}
                  </span>
                  <span className="text-text-muted">
                    {" "}
                    · {activeStudy.phase}
                  </span>
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <label htmlFor="study-filter" className="sr-only">
              Filter by study
            </label>
            <select
              id="study-filter"
              value={selectedStudyId}
              onChange={(e) => onStudyChange(e.target.value)}
              className="min-w-[160px] rounded-md border border-border bg-surface-raised px-3 py-2 text-sm text-text-primary transition-colors duration-(--transition-fast) hover:border-text-muted focus:border-primary focus:ring-2 focus:ring-primary-light focus:outline-none">
              <option value="">All studies</option>
              {studies.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} · {s.phase}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
