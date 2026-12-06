# CampusFlow

CampusFlow is a responsive student dashboard for tracking course projects, progress, upcoming deadlines, and learning resources. Week 1 migrates the original dashboard from traditional CSS to Tailwind CSS while keeping the existing Vanilla JavaScript menu and project filters.

## Technologies

- HTML
- Vanilla JavaScript (ES modules)
- Tailwind CSS 4 with the official Vite plugin
- Vite

Tailwind is compiled locally through Vite. The page does not load Tailwind from a CDN.

For class-name completion in Visual Studio Code, install the **Tailwind CSS IntelliSense** extension (`bradlc.vscode-tailwindcss`).

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Create a production build or serve it locally:

```bash
npm run build
npm run preview
```

## Features

- Responsive dashboard with course progress and statistics.
- Mobile navigation that opens and closes accessibly.
- Project cards with All, Active, and Done filters.
- Upcoming deadlines and course resource panels.
- Visible keyboard focus styles and project-card hover feedback.
- A weekly-focus information component.

## Project structure

```text
.
├── index.html          # Dashboard content and Tailwind utility classes
├── src/
│   ├── app.js          # Mobile navigation and project filtering
│   └── styles.css      # Tailwind import and small global defaults
├── vite.config.js      # Tailwind Vite plugin
├── package.json
├── AI_USAGE.md
├── REFLECTION.md
└── TASK.md             # Week 1 assignment instructions
```

The original weekly archives remain in the local `incoming/` directory, which is ignored by Git.

## Scripts

- `npm run dev` — start Vite in development mode.
- `npm run build` — create the production build in `dist/`.
- `npm run preview` — serve the production build locally.

No automated test or lint scripts are configured for this Week 1 Vanilla project. The browser behavior and production build are checked as part of the assignment workflow.
