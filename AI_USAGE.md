# AI usage record

**Project:** CampusFlow, Week 1 — Tailwind CSS migration

**AI tool:** OpenAI Codex

## Tasks that used AI

- Audited the repository, Git state, and the ten supplied assignment archives.
- Configured Tailwind CSS 4 with the Vite plugin.
- Migrated the dashboard layout to Tailwind utility classes and updated the mobile-menu and project-filter scripts.
- Updated the project README and this usage record.

## Code and configuration generated or substantially drafted with AI

- `vite.config.js`, the Tailwind import and global defaults in `src/styles.css`, and the corresponding dependency updates.
- Tailwind utility markup for the header, hero, dashboard, project cards, filters, deadline and resource panels, footer, and weekly-focus component.
- The JavaScript changes that operate the mobile menu and selected project filter.

## Review and verification

- The existing HTML, JavaScript, and CSS were inspected before changes, and Week 1 requirements were compared with the supplied task.
- The migration was reviewed against the original structure and behavior. The production build and the menu/filter interactions were checked after implementation.
- Generated class lists and configuration were reviewed and adjusted during implementation.

## Reflection

The student should complete `REFLECTION.md` independently, as required by the assignment.

## Week 2 — TypeScript and data-driven dashboard

### Tasks that used AI

- Migrated the existing dashboard to a strict Vite TypeScript setup.
- Added typed project and deadline data, DOM rendering, filtering, validation, and local persistence.
- Updated project documentation and reviewed the implementation against the Week 2 assignment requirements.

### Code and configuration generated or substantially drafted with AI

- TypeScript configuration, Vite configuration, and package scripts/dependencies.
- Domain types and initial project/deadline data.
- Safe DOM rendering, typed filters/navigation, project form validation, and guarded `localStorage` reads/writes.

### Review and verification

- The assignment was compared with the Week 1 dashboard and its existing behavior.
- The production build performs a strict TypeScript check.
- Browser checks covered inline validation, rendering an HTML-looking title as literal text, adding a project, and persistence after reload.
- The storage type guard and `try/catch` fallback were reviewed for malformed or unavailable storage. The DevTools malformed-value interaction was not completed after the browser session reset.
- No personal reflection has been written; `REFLECTION.md` remains for the student.

## Week 3 — API data and loading states

### Tasks that used AI

- Moved project and deadline data from TypeScript constants into JSON files served by Vite.
- Added runtime guards, a typed API module, independent loading/error states with retry, and current weather for Riga from Open-Meteo.
- Updated persistence to reuse the project guard and use a Week 3 storage key.
- Reviewed the assignment requirements and updated the README.

### Review and verification

- `npm run build` passed with strict TypeScript checking.
- Confirmed `fetch` is used only in `src/api.ts`; source contains no explicit `any`, TypeScript suppression directives, or type assertions.
- Browser review showed four API projects, three deadlines, the current weather card, and working Active/Done filters.
- The timeout is set to eight seconds. Network blocking and malformed remote JSON were not manually exercised in DevTools.
- No personal reflection has been written; `REFLECTION.md` remains the student's work.

## Week 4 — React and typed components

### Tasks that used AI

- Migrated the existing dashboard interface from static HTML and imperative DOM rendering to React and TypeScript components.
- Added typed props for data components, independent loading/error/empty states, deadline sorting, a local project filter, and mobile menu state.
- Configured the Vite React plugin, TypeScript JSX mode, and Oxlint with React and accessibility rules.
- Updated project documentation.

### Review and verification

- Confirmed `src/types.ts`, `src/guards.ts`, and `src/api.ts` were carried over unchanged from Week 3.
- `npm run build` and `npm run lint` passed.
- Browser review confirmed the API cards, weather, the Done filter, and the mobile menu. Malformed/blocked API states were not re-exercised in DevTools during this week.
- No `useEffect`, direct DOM querying, or unsafe HTML injection is used by the React UI. No personal reflection has been written.

## Week 5 — React state and project form

### Tasks that used AI

- Added a controlled Add a project form and a standalone pure validation module, including a 200-character description limit and live counter.
- Lifted user-created projects into `App` so the project list and active-project count share the same state.
- Added a generic `useLocalStorage<T>` hook with runtime validation and safe fallback behavior.
- Updated the README and AI usage record.

### Review and verification

- `npm run build` and `npm run lint` passed.
- Browser checks showed all five field errors for an empty submission, added a valid project, confirmed the fields reset, and confirmed the project remained after reload.
- Confirmed malformed Week 5 storage falls back to the API projects, then removed the Week 5 test key; the prior Week 2 storage entry was left intact.
- `src/types.ts` and `src/api.ts` remain unchanged from Week 4. `localStorage` calls are confined to `src/hooks/useLocalStorage.ts`; no `useEffect`, uncontrolled form access, or in-place state mutation is used.
- Progress 100, the 201-character counter boundary, and hostile text rendering were not manually exercised. No personal reflection has been written.

## Week 6 — Client-side routing

### Tasks that used AI

- Added React Router with a shared layout and routes for the dashboard, projects, project details, deadlines, and unknown paths.
- Split the route content into page components and used URL parameters for project details.
- Added the required deadline fixtures and kept user-created projects under the Week 6 storage key.
- Added a project filter encoded in the URL query string and updated the README.

### Review and verification

- `npm run build` and `npm run lint` passed.
- Browser review confirmed direct project and deadline URLs, the `Done` query filter, project detail navigation and browser Back, an unknown project id, a 404 path, mobile menu navigation, and a direct deadline-page refresh.
- Confirmed `src/types.ts`, `src/api.ts`, and `src/guards.ts` were unchanged. No `useEffect`, imperative DOM access, unsafe HTML, explicit `any`, or type assertions were added.
- No personal reflection has been written; `REFLECTION.md` remains the student's work.

## Week 7 — React-owned data loading

### Tasks that used AI

- Updated the API functions to accept cancellation signals while retaining the eight-second request timeout.
- Added `useFetch<T>` with loading, success, error, retry, and AbortController cleanup states.
- Moved project and deadline loading into `App`, weather loading into `WeatherCard`, and reduced `main.tsx` to one root render.
- Added route scroll-to-top behavior and the optional Escape key behavior for the mobile menu.
- Updated the Week 7 package name, local storage key, and project documentation.

### Review and verification

- `npm run build` and `npm run lint` passed.
- Confirmed `main.tsx` has one `root.render`, no API import, and no data state. The only `useEffect` calls are in `useFetch`, `Layout`, and the optional menu behavior in `Header`.
- Confirmed `src/types.ts` and `src/guards.ts` remain unchanged; `localStorage` remains confined to `useLocalStorage`.
- No personal reflection has been written; `REFLECTION.md` remains the student's work.

## Week 8 — Automated tests and CI

### Tasks that used AI

- Added Vitest 4, jsdom 27, and React Testing Library dependencies, scripts, and jsdom configuration.
- Extracted project status filtering into a pure `filterProjects` function and added tests for filter behavior.
- Added deterministic date arithmetic through an optional reference date, then tested date boundaries and project form validation.
- Added accessible, user-level component tests for `ProjectFilters` and `ErrorBox`, plus optional runtime project guard tests.
- Added a root GitHub Actions workflow for lint, build, and tests. The workflow runs from the repository root to keep this a single application, as specified by the integration brief.

### Review and verification

- `npm test` passed with 31 tests across six files; `npm run build` and `npm run lint` passed.
- Temporarily mutated each tested module/component in turn and confirmed its corresponding test file failed, then restored the original source.
- The GitHub Actions workflow could not be run on GitHub because no branch was pushed. It is configured for both pushes and pull requests.
- `daysUntil` needed a reference-date parameter because the inherited Week 6 implementation did not yet accept one as assumed in the Week 8 task.
- No personal reflection has been written; `REFLECTION.md` remains the student's work.

## Week 9 — Security review

### Tasks that used AI

- Implemented safe description formatting for `**bold**` and line breaks with React elements, plus tests for plain text and HTML-looking input.
- Added Content Security Policy and related response headers to the Vite preview, and an audit step to the Week 9 workflow.
- Drafted `SECURITY.md` covering the threat review, CSP, dependency audit, and token/CSRF guidance.

### Review and verification

- `npm test` passed with 36 tests; `npm run lint`, `npm run build`, and `npm audit` passed with zero current advisories.
- Temporarily installed `lodash@4.17.20`, confirmed `npm audit` reported its high severity advisories, then removed it and confirmed the audit returned to zero.
- Verified the production preview returned the required CSP, `X-Content-Type-Options`, and `Referrer-Policy` headers.
- The GitHub Actions workflow could not be run on GitHub because no branch was pushed.
- The manual browser form check was not completed; the native date control did not accept input. No test project was submitted or saved.
- No personal reflection has been written; `REFLECTION.md` remains the student's work.

## Week 10 — Privacy by design

### Tasks that used AI

- Added a browser-storage inventory, export, and CampusFlow-only deletion helpers with unit tests.
- Made the weather card require an explicit choice before calling Open-Meteo, with a saved and revocable consent preference.
- Added the `/privacy` notice and key inventory page, a confirmed delete flow, a footer link, and the `PRIVACY.md` inventory.
- Updated the root workflow to run dependency audit, lint, build, and tests for the single root application.

### Review and verification

- `npm run lint`, `npm run build`, and `npm test` passed; the test suite has 48 tests across eleven files.
- The weather component tests confirm there is no fetch without consent, opt-in calls the mocked fetch, and turning it off returns to the opt-in state. The browser Network panel also showed no Open-Meteo request on Dashboard before consent.
- The privacy tests cover old CampusFlow keys, UTF-8 byte sizes, stable key snapshots during deletion, export timestamps, malformed JSON, and leaving another app's key untouched. A temporary index-shifting deletion mutation failed the delete test. A separate mutation that reversed app-state clearing and storage deletion left the current project key as `[]`, which failed the App deletion test. Both mutations were restored.
- Browser review confirmed `/privacy` and its title render, the current `localhost:5173` storage was empty at inspection time, and the separate `127.0.0.1:5173` origin contained an older Week 2 entry. That existing browser data was left untouched.
- The real weather consent button was not activated in the browser, so no profile IP address was sent to Open-Meteo during verification; the opt-in path is covered with a mocked request.
- The Week 10 GitHub Actions workflow cannot be run on GitHub until a branch is pushed. No push or PR was made.
- No personal reflection has been written; `REFLECTION.md` remains for the student.
