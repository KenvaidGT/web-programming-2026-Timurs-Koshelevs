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
