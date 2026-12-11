# Routing & Providers — Nordic Slate

- **Provider Hierarchy (`src/App.tsx`):** `ThemeProvider` &rarr; `AuthProvider` &rarr; `ToastProvider` &rarr; `BrowserRouter` &rarr; `Layout` &rarr; `Suspense` (`PageFallback`).
- **Per-Page Lazy Splitting:** Every page component in `src/pages/` is imported with `React.lazy()`.
- **Guest Guard:** `GuestOnlyRoute` protects `/login` and `/register`, redirecting authenticated users to `/`.
- **Fallback:** Unmatched routes redirect cleanly to `/404` (`NotFoundPage`).
