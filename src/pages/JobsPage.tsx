import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { JobCard } from "@/components/OpportunityCards";
import OpportunityFilter from "@/components/OpportunityFilter";
import { CardsSkeleton, EmptyState, ErrorState } from "@/components/StateFeedback";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getJobs } from "@/services/jobsService";
import { OpportunityFilters } from "@/types/models";

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: OpportunityFilters = useMemo(
    () => ({
      q: searchParams.get("q") || "",
      country: searchParams.get("country") || "",
      salary_gte: searchParams.get("salary_gte") || "",
      category: searchParams.get("category") || "",
    }),
    [searchParams],
  );

  const { data: jobs, loading, error, refetch } = useAsyncResource(
    signal => getJobs(filters, signal),
    [filters],
  );

  function handleApply(next: OpportunityFilters) {
    const params = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => {
      if (v !== undefined && String(v).trim() !== "") {
        params.set(k, String(v).trim());
      }
    });
    setSearchParams(params);
  }

  return (
    <div className="ns-container" style={{ paddingTop: 32 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 30, marginBottom: 6 }}>Fresher Jobs Directory</h1>
        <p style={{ margin: 0, color: "var(--ns-text-muted)", fontSize: 15 }}>
          {loading ? "Loading jobs..." : `${jobs?.length ?? 0} fresher roles available`}
        </p>
      </div>

      <div className="ns-directory-layout">
        <OpportunityFilter initialFilters={filters} onApply={handleApply} />

        <div>
          {loading && <CardsSkeleton count={6} />}
          {!loading && error && <ErrorState message={error} onRetry={refetch} />}
          {!loading && !error && (!jobs || jobs.length === 0) && (
            <EmptyState
              title="No matching jobs found"
              description="Adjust your keyword, location, or minimum salary filters to view more jobs."
              actionLabel="Clear all filters"
              onAction={() => setSearchParams(new URLSearchParams())}
            />
          )}
          {!loading && !error && jobs && jobs.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))", gap: 16 }}>
              {jobs.map(item => (
                <JobCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
