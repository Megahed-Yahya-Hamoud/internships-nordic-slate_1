import axios, { AxiosRequestConfig } from "axios";
import { API_CONFIG } from "./config";

export const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: API_CONFIG.defaultHeaders,
});

type CacheEntry<T> = {
  data: T;
  expiresAt: number;
};

const memoryCache = new Map<string, CacheEntry<unknown>>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function buildCacheKey(
  url: string,
  params?: Record<string, unknown>,
): string {
  if (!params) return url;
  const entries = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .sort(([a], [b]) => a.localeCompare(b));

  if (entries.length === 0) return url;
  const search = new URLSearchParams(
    entries.map(([key, value]) => [key, String(value)]),
  ).toString();
  return `${url}?${search}`;
}

export type FetchOptions = {
  params?: Record<string, unknown>;
  cache?: boolean;
  cacheTTLMs?: number;
  signal?: AbortSignal;
};

export async function fetchResource<T>(
  url: string,
  options: FetchOptions = {},
): Promise<T> {
  const {
    params,
    cache = true,
    cacheTTLMs = API_CONFIG.cacheTTLMs,
    signal,
  } = options;

  const cleanParams = params
    ? Object.fromEntries(
        Object.entries(params).filter(
          ([, v]) => v !== undefined && v !== null && String(v).trim() !== "",
        ),
      )
    : undefined;

  const key = buildCacheKey(url, cleanParams);

  if (cache) {
    const cached = memoryCache.get(key) as CacheEntry<T> | undefined;
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
  }

  if (!signal && inFlightRequests.has(key)) {
    return inFlightRequests.get(key) as Promise<T>;
  }

  const config: AxiosRequestConfig = {
    params: cleanParams,
    signal,
  };

  const promise = apiClient
    .get<T>(url, config)
    .then(response => {
      if (cache) {
        memoryCache.set(key, {
          data: response.data,
          expiresAt: Date.now() + cacheTTLMs,
        });
      }
      return response.data;
    })
    .finally(() => {
      inFlightRequests.delete(key);
    });

  if (!signal) {
    inFlightRequests.set(key, promise);
  }

  return promise;
}

export async function postResource<TResponse, TBody>(
  url: string,
  body: TBody,
  invalidatePrefix?: string,
): Promise<TResponse> {
  const response = await apiClient.post<TResponse>(url, body);
  if (invalidatePrefix) {
    clearApiCache(invalidatePrefix);
  }
  return response.data;
}

export function clearApiCache(prefix?: string): void {
  if (!prefix) {
    memoryCache.clear();
    return;
  }
  for (const key of memoryCache.keys()) {
    if (key.startsWith(prefix)) {
      memoryCache.delete(key);
    }
  }
}

export function normalizeApiError(
  error: unknown,
  fallback = "Something went wrong while contacting the server.",
): string {
  if (!error) return fallback;
  if (axios.isCancel(error)) return "";
  if (axios.isAxiosError(error)) {
    if (error.code === "ERR_CANCELED") return "";
    if (error.response?.status === 404) {
      return "Requested item could not be found.";
    }
    if (error.response && error.response.status >= 500) {
      return "Server error occurred. Please try again shortly.";
    }
    const data = error.response?.data as any;
    if (typeof data?.message === "string") return data.message;
    if (typeof data?.error === "string") return data.error;
    if (error.message) return error.message;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
