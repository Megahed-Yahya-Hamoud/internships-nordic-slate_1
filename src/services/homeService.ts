import { ENDPOINTS } from "@/api/endpoints";
import { fetchResource } from "@/api/httpClient";
import { TrendingItem } from "@/types/models";

export function getTrending(signal?: AbortSignal): Promise<TrendingItem[]> {
  return fetchResource<TrendingItem[]>(ENDPOINTS.trending, { signal });
}
