import { ENDPOINTS } from "@/api/endpoints";
import { fetchResource } from "@/api/httpClient";
import { Job, OpportunityFilters } from "@/types/models";

export function getJobs(
  filters?: OpportunityFilters,
  signal?: AbortSignal,
): Promise<Job[]> {
  const hasFilters = Boolean(
    filters &&
      Object.values(filters).some(v => v !== undefined && String(v).trim() !== ""),
  );
  return fetchResource<Job[]>(ENDPOINTS.jobs.list, {
    params: filters,
    signal,
    cache: !hasFilters,
  });
}

export function getJobById(
  id: string | number,
  signal?: AbortSignal,
): Promise<Job> {
  return fetchResource<Job>(ENDPOINTS.jobs.detail(id), { signal });
}
