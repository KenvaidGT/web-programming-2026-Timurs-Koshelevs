# CampusFlow

CampusFlow is a responsive student dashboard for tracking course projects, progress, upcoming deadlines, and learning resources. The project is developed incrementally across the semester: Week 1 introduced Tailwind CSS, Week 2 added typed data-driven rendering, and Week 3 moved projects and deadlines to validated JSON endpoints.

## Technologies

- HTML and TypeScript (strict mode)
- Vite 8
- Tailwind CSS 4 with the official Vite plugin
- JSON endpoints served from `public/api/` and Open-Meteo current weather
- Browser `localStorage` for user-created projects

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
- Accessible mobile navigation and keyboard focus styles.
- Project cards generated from typed data, with All, Active, and Done filters.
- Upcoming deadlines generated from typed data.
- Add Project form with inline validation for title, description, category, due date, and progress.
- New projects are rendered as text nodes and persist in a week-specific `localStorage` key.
- Malformed saved data is rejected safely and the dashboard falls back to its initial projects.
- Projects and deadlines load independently from `/api/projects.json` and `/api/deadlines.json`, with loading, error/retry, and empty states.
- API responses are validated with type guards before use; all network requests are contained in `src/api.ts` and use an eight-second timeout.
- Current Riga temperature and wind are loaded from Open-Meteo. If weather is unavailable, project and deadline data remain usable.
- Week 3 user-created projects use the separate `campusflow.week03.localProjects` storage key.

## Project structure

```text
.
├── index.html          # Dashboard markup and Tailwind utility classes
├── src/
│   ├── app.ts          # Typed mobile navigation and project filters
│   ├── api.ts          # Typed JSON and Open-Meteo requests
│   ├── guards.ts       # Runtime validation for API and saved data
│   ├── main.ts         # Form handling and application setup
│   ├── render.ts       # Safe, typed DOM rendering
│   ├── storage.ts      # Validated localStorage persistence
│   ├── types.ts        # Shared domain types
│   ├── validation.ts   # Project form validation
│   └── styles.css      # Tailwind import and small global defaults
├── public/api/
│   ├── projects.json   # Project API response
│   └── deadlines.json  # Deadline API response
├── vite.config.ts      # Tailwind Vite plugin
├── tsconfig.json       # Strict TypeScript configuration
├── package.json
├── AI_USAGE.md
└── REFLECTION.md       # Reserved for the student's own reflection
```

The original weekly archives remain in the local `incoming/` directory, which is ignored by Git and is not part of project history.

## Scripts

- `npm run dev` — start Vite in development mode.
- `npm run typecheck` — run the TypeScript compiler without emitting files.
- `npm run build` — type-check and create a production build in `dist/`.
- `npm run preview` — serve the production build locally.

No automated test or lint scripts are configured for this week's Vanilla TypeScript project. The production build and relevant browser interactions are checked as part of the assignment workflow.
