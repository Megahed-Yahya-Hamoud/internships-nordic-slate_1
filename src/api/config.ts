const rawBaseUrl =
  import.meta.env.VITE_API_BASE_URL || "https://internships-api.vercel.app";

export const API_CONFIG = {
  baseURL: rawBaseUrl.replace(/\/+$/, ""),
  timeout: 15000,
  cacheTTLMs: 5 * 60 * 1000,
  defaultHeaders: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
} as const;
