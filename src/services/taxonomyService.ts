import { ENDPOINTS } from "@/api/endpoints";
import { fetchResource } from "@/api/httpClient";

export function getCategories(signal?: AbortSignal): Promise<string[]> {
  return fetchResource<string[]>(ENDPOINTS.categories, { signal });
}

export function getFrameworks(signal?: AbortSignal): Promise<string[]> {
  return fetchResource<string[]>(ENDPOINTS.frameworks, { signal });
}
