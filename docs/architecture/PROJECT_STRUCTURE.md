# Project Structure — Nordic Slate

```text
internships-nordic-slate/
├── .env                       # VITE_API_BASE_URL=https://internships-api.vercel.app
├── index.html                 # Zero-FOUC Light/Dark bootstrap + Plus Jakarta Sans / Inter fonts
├── package.json               # Lean React 18 + Router v6 + Axios + Tabler Icons
├── vite.config.ts             # @/ alias & SWC bundler
└── src/
    ├── main.tsx               # ReactDOM mount + global.css
    ├── App.tsx                # Providers (Theme > Auth > Toast) + lazy Routes
    ├── api/
    │   ├── config.ts          # API_CONFIG (baseURL, timeout, cacheTTLMs)
    │   ├── endpoints.ts       # Verified endpoints registry
    │   └── httpClient.ts      # Axios instance, TTL cache, request deduplication, error normalizer
    ├── context/
    │   ├── ThemeContext.tsx   # Light/Dark/OS theme manager (ns_theme_preference)
    │   ├── AuthContext.tsx    # Session state (ns_auth_user)
    │   └── ToastContext.tsx   # Global toast notification stack
    ├── hooks/
    │   └── useAsyncResource.ts# Standardized async fetch hook with AbortController
    ├── services/
    │   ├── internshipsService.ts
    │   ├── jobsService.ts
    │   ├── coursesService.ts
    │   ├── homeService.ts
    │   ├── taxonomyService.ts
    │   └── authService.ts
    ├── types/
    │   └── models.ts          # TypeScript domain models
    ├── data/
    │   └── staticContent.ts   # Partner companies, platform stats, reviews, FAQs
    ├── styles/
    │   ├── tokens.css         # [data-theme="light"] & [data-theme="dark"] variables
    │   └── global.css         # Nordic Slate layout, cards, chips, skeleton, marquee, toast CSS
    ├── components/
    │   ├── Layout.tsx
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   ├── CommandSearchModal.tsx
    │   ├── OpportunityFilter.tsx
    │   ├── OpportunityCards.tsx
    │   ├── CompaniesMarquee.tsx
    │   └── StateFeedback.tsx
    └── pages/
        ├── HomePage.tsx
        ├── InternshipsPage.tsx
        ├── InternshipDetailPage.tsx
        ├── JobsPage.tsx
        ├── JobDetailPage.tsx
        ├── CoursesPage.tsx
        ├── CourseDetailPage.tsx
        ├── BigCoursesPage.tsx
        ├── BigCourseDetailPage.tsx
        ├── LoginPage.tsx
        ├── RegisterPage.tsx
        └── NotFoundPage.tsx
```

| File | Responsibility | Depends On | Used By | Scope |
| --- | --- | --- | --- | --- |
| `src/api/config.ts` | Single `baseURL` & timeout config | `.env` | `src/api/httpClient.ts` | Shared |
| `src/api/endpoints.ts` | Verified API path constants | None | All `src/services/*` | Shared |
| `src/api/httpClient.ts` | Axios client, TTL cache, deduplication | `config.ts` | All `src/services/*`, `LoginPage`, `RegisterPage` | Shared |
| `src/hooks/useAsyncResource.ts` | Loading/error/refetch/abort hook | `httpClient.ts` | All data pages, `CommandSearchModal`, `OpportunityFilter` | Shared |
| `src/context/ThemeContext.tsx` | Light/Dark mode + OS preference sync | `localStorage` | `Header.tsx`, `App.tsx` | Shared |
| `src/context/AuthContext.tsx` | User session state | `localStorage` | `Header`, `GuestOnlyRoute`, Detail pages, `LoginPage` | Shared |
| `src/components/OpportunityFilter.tsx` | Left `280px` sticky filter rail | `taxonomyService.ts` | `InternshipsPage`, `JobsPage` | Shared UI |
| `src/components/OpportunityCards.tsx` | `InternshipCard`, `JobCard`, `CourseCard`, `BigCourseCard` | `models.ts` | `HomePage`, `InternshipsPage`, `JobsPage`, `CoursesPage`, `BigCoursesPage` | Shared UI |
| `src/components/StateFeedback.tsx` | Skeletons, ErrorState, EmptyState | `@tabler/icons-react` | All pages | Shared UI |
