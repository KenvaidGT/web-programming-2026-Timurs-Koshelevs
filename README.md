# CampusFlow

CampusFlow is a responsive student dashboard for tracking course projects, progress, upcoming deadlines, and learning resources. The project is developed incrementally across the semester: Week 1 introduced Tailwind CSS, Week 2 added TypeScript and data-driven rendering, Week 3 connected validated JSON APIs, Week 4 migrated the interface to typed React components, Week 5 added state and validated local persistence, Week 6 introduced client-side routing, Week 7 moved cancellable data loading into React, Week 8 added automated tests and CI, and Week 9 added safe rich-text rendering and security headers.

## Technologies

- React and TypeScript (strict mode)
- React Router for client-side navigation
- A reusable `useFetch<T>` hook for component-owned, cancellable API requests
- Vitest unit and component tests run with `npm test`; GitHub Actions runs lint, build, and tests
- Vite 8
- Tailwind CSS 4 with the official Vite plugin
- JSON endpoints served from `public/api/` and Open-Meteo current weather
- Browser `localStorage` accessed through the custom `useLocalStorage<T>` hook

Tailwind CSS is compiled locally through Vite; the page does not load Tailwind from a CDN. For class-name completion in Visual Studio Code, install the **Tailwind CSS IntelliSense** extension (`bradlc.vscode-tailwindcss`).

## Getting started

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

`npm run build` runs the strict TypeScript check before building the site.

## Features

- Responsive dashboard with course progress and statistics.
- Dashboard, projects, project details, deadlines, and not-found pages with a shared header and footer.
- Project detail pages use the project id in the URL; browser navigation preserves the project status filter in the query string.
- Project details support `**bold**` text and line breaks; HTML-looking descriptions remain plain text.
- Accessible mobile navigation and keyboard focus styles.
- Project cards generated from typed data, with All, Active, and Done filters.
- Upcoming deadlines generated from typed data.
- Controlled Add a project form with inline validation, a 200-character description limit and live counter.
- Newly added projects are kept in App state and persisted under `campusflow.week09.localProjects` through `useLocalStorage<T>`.
- Invalid saved project data is rejected by a type guard; unavailable browser storage falls back safely.
- Projects and deadlines load independently from `/api/projects.json` and `/api/deadlines.json` through `useFetch<T>`, with loading, error/retry, and empty states. Weather loads while the dashboard is open.
- API responses are validated with type guards before use; all network requests are contained in `src/api.ts` and use an eight-second timeout.
- The production preview sends a strict Content Security Policy, `X-Content-Type-Options`, and `Referrer-Policy` headers.
- Current Riga temperature and wind are loaded from Open-Meteo. If weather is unavailable, project and deadline data remain usable.
- The React interface uses typed components and props for API data, with local state for the menu, project filter, form fields and user-created projects.

## Project structure

```text
.
├── index.html          # Dashboard markup and Tailwind utility classes
├── src/
│   ├── App.tsx         # Route definitions and typed data props
│   ├── api.ts          # Typed JSON and Open-Meteo requests
│   ├── categories.ts   # Typed project category options
│   ├── guards.ts       # Runtime validation for API data
│   ├── hooks/
│   │   ├── useFetch.ts       # Cancellable API loading hook
│   │   └── useLocalStorage.ts # Validated persistence hook
│   ├── main.tsx        # Browser router and React root setup
│   ├── index.css       # Tailwind import and small global defaults
│   ├── project-filter.ts # Local filter union type
│   ├── projectFilter.ts # Pure project filtering function
│   ├── richText.tsx    # Safe description formatting
│   ├── types.ts        # Shared domain types
│   ├── validation.ts   # Pure project form validation
│   ├── components/     # Shared layout, navigation, cards, sections, and tests
│   ├── pages/          # Dashboard, project, deadline, and 404 pages
│   └── *.test.ts(x)    # Unit and component tests beside source modules
├── public/api/
│   ├── projects.json   # Project API response
│   └── deadlines.json  # Deadline API response
├── vite.config.ts      # Tailwind Vite plugin
├── tsconfig.json       # Strict TypeScript configuration
├── .github/workflows/  # Week 8 test and Week 9 security workflows
├── SECURITY.md         # Threat review, CSP, audits, token and CSRF guidance
├── package.json
├── AI_USAGE.md
└── REFLECTION.md       # Reserved for the student's own reflection
```

The original weekly archives remain in the local `incoming/` directory, which is ignored by Git and is not part of project history.

## Scripts

- `npm run dev` — start Vite in development mode.
- `npm run typecheck` — run the TypeScript compiler without emitting files.
- `npm run lint` — run Oxlint with React and accessibility rules.
- `npm run build` — type-check and create a production build in `dist/`.
- `npm test` — run the Vitest suite once; `npm run test:watch` runs it in watch mode.
- `npm audit` — inspect known dependency advisories.
- `npm run preview` — serve the production build locally.

The root GitHub Actions workflows run lint, the type-checking production build, and tests on pushes and pull requests. The Week 9 workflow also runs `npm audit --audit-level=high`.
