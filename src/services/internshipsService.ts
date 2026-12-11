import { ENDPOINTS } from "@/api/endpoints";
import { fetchResource } from "@/api/httpClient";
import { Internship, OpportunityFilters } from "@/types/models";

export function getInternships(
  filters?: OpportunityFilters,
  signal?: AbortSignal,
): Promise<Internship[]> {
  const hasFilters = Boolean(
    filters &&
      Object.values(filters).some(v => v !== undefined && String(v).trim() !== ""),
  );
  return fetchResource<Internship[]>(ENDPOINTS.internships.list, {
    params: filters,
    signal,
    cache: !hasFilters,
  });
}

export function getInternshipById(
  id: string | number,
  signal?: AbortSignal,
): Promise<Internship> {
  return fetchResource<Internship>(ENDPOINTS.internships.detail(id), {
    signal,
  });
}
