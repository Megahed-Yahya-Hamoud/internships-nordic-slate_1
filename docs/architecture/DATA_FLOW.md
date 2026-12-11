# Data Flow & API Migration — Nordic Slate

- **Base URL:** `https://internships-api.vercel.app` (configured in `.env` via `VITE_API_BASE_URL` and centralized in `src/api/config.ts`).
- **Verified Endpoints (`src/api/endpoints.ts`):**
  - `GET /trending` (`homeService.ts`)
  - `GET /internships`, `GET /internships/:id` (`internshipsService.ts`)
  - `GET /jobs`, `GET /jobs/:id` (`jobsService.ts`)
  - `GET /courses`, `GET /courses/:id`, `GET /bigCourses`, `GET /bigCourses/:id` (`coursesService.ts`)
  - `GET /categories`, `GET /framework` (`taxonomyService.ts`)
  - `GET /users`, `POST /users` (`authService.ts`, with local session fallback if Vercel serverless `json-server` rejects writes)

```mermaid
flowchart LR
    API["https://internships-api.vercel.app/"] <--> Client["httpClient.ts (Axios + 5m TTL Cache + Dedupe)"]
    Config["api/config.ts + endpoints.ts"] --> Client
    Client <--> Services["services/* (internships, jobs, courses, home, taxonomy, auth)"]
    Services --> Hook["useAsyncResource.ts (AbortController)"]
    Hook --> Pages["Pages & CommandSearchModal & OpportunityFilter"]
    AuthSvc["authService.ts"] --> AuthCtx["AuthContext.tsx"] --> AuthUI["Header & Detail Apply Flows"]
```
