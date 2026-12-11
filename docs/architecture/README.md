# Internships (Nordic Slate) — Architecture Documentation

Interactive and Markdown architecture documentation for the **Nordic Slate** frontend application (Concept 1: Modern Minimal SaaS).

> Open [`architecture.html`](./architecture.html) directly in any browser for an interactive explorer with clickable routes, searchable file tree, expandable component hierarchy, data flow stages, and Light/Dark theme token swatches.

## Files in This Directory

- [`architecture.html`](./architecture.html) — Self-contained interactive architecture explorer
- [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) — Folder and file guide with dependencies and consumers
- [`SITEMAP.md`](./SITEMAP.md) — Complete route map (public and guest-only routes)
- [`COMPONENT_MAP.md`](./COMPONENT_MAP.md) — Shared and page-specific component trees
- [`DATA_FLOW.md`](./DATA_FLOW.md) — Centralized API config, `https://internships-api.vercel.app/` integration, caching, and hooks
- [`ROUTING_MAP.md`](./ROUTING_MAP.md) — `react-router-dom` lazy routes, `GuestOnlyRoute` guard, and providers
- [`STYLING_MAP.md`](./STYLING_MAP.md) — Light/Dark theme tokens (`tokens.css`) and CSS styling map
- [`dependency-map.mmd`](./dependency-map.mmd) — Standalone Mermaid module dependency graph

## Run & Build Commands

```bash
yarn install
yarn dev       # Vite dev server
yarn tsc       # TypeScript check
yarn lint      # ESLint verification
yarn build     # Production build
```
