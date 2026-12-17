# Decision log

Session: Routing architecture

Router: React Router 7.18.7.

Mode: Declarative Mode.

Reason: The application is a Vite SPA. Declarative routing provides the required nested routes, dynamic parameters and URL navigation without introducing unnecessary data-router features.

- Router placement: BrowserRouter is mounted in main.tsx.
- Reason: Keeps routing infrastructure at the application entry point and leaves App responsible for application composition.

### Routing paths

- **Catalog route:** `/characters`.
- **Root route:** `/` redirects to `/characters`.
- **Reason:** Explicit URLs make page responsibilities clear and leave room for future application sections.

### Master-detail routing

- **Approach:** Nested route `/characters/:characterId`.
- **Rendering:** `CharacterDetailsPage` is rendered through the `Outlet` inside `CharactersPage`.
- **Reason:** Keeps the character list visible while displaying the selected character alongside it.

### URL state management

- **Approach:** Store catalog state in URL query parameters.
- **Parameters:** `page` for pagination and `search` for search queries.
- **Dynamic route parameter:** `characterId` for character details.
- **Reason:** URL remains the source of truth for navigation state, supports browser history, direct links and page reloads.
- **Behavior:** Search resets pagination to page 1. Opening and closing character details preserves the current query parameters.

### API structure

- **Approach:** Use a single `charactersApi.ts` module for character-related API requests.
- **Reason:** The API layer is currently small, so keeping related requests together avoids unnecessary file fragmentation. It can be split later if complexity grows.

### 2026-12-16 — Query parameters architecture

- **Did:** Planned separation of catalog query parameters management.
- **Options considered:**
  - A — Manage query parameters directly in `CharactersPage`.
  - B — Create a separate component for search and pagination controls.
- **Decision & justification:** Chose option B to separate functionality and responsibilities between components.
- **Concepts explained:** React Router `useSearchParams`, query parameters, separation of concerns.
- **TODO:** Create `CharactersControls` component and implement query parameters management.

### E2E tests

- Chosen approach: Inline tests.
- Rationale: The project has a small number of user journeys, so separate Page Objects would add unnecessary abstraction.
- Test scenarios:
  - Pagination changes the current page.
  - Character details open and close.
  - Search filters characters and resets pagination.
  - Unknown routes display the 404 page.

### Deployment

- Choice: GitHub Actions + GitHub Pages.
- Reason: automate the build and deployment process after pushing changes to GitHub.

### GitHub Pages routing

- Choice: Use `import.meta.env.BASE_URL` as BrowserRouter basename.
- Reason: Support the module's nested GitHub Pages URL without hardcoding the deployment path.
- Choice: Let the existing GitHub Actions workflow provide Vite's base path.
- Reason: Keep deployment configuration centralized in the shared workflow.
