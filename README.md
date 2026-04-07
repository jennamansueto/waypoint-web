# waypoint-web

React frontend for the Waypoint project tracking platform. Connects to [waypoint-api](https://github.com/jennamansueto/waypoint-api) for all data.

## Architecture

```
waypoint-web (this app)
      │
      ▼  REST / JSON (proxied via Vite)
waypoint-api
      │
      ▼  POST /webhooks/ingest
waypoint-events
```

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **Testing:** Vitest + Testing Library

## Getting Started

```bash
npm install
npm run dev     # start on http://localhost:3000
```

> The Vite dev server proxies `/api/*` requests to `http://localhost:3001` (waypoint-api).

## Pages

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Dashboard` | Project overview grid |
| `/projects/:projectId` | `ProjectBoard` | Kanban board (To Do / In Progress / Done) |
| `/tasks/:taskId` | `TaskDetail` | Task detail with metadata |
| `/settings` | `Settings` | Workspace preferences |

## Intentional Gaps (for demo)

These features are **not yet implemented** — they serve as realistic tasks for the CLI demo:

- **Comments section** on task detail page (WAYPOINT-24)
- **Dark mode** toggle in settings
- **i18n** / language selector (Spanish + French)

## Testing

```bash
npm test          # run tests with coverage
npm run test:watch  # watch mode
```

## Environment Variables

The Vite dev server proxies API requests. No additional env vars needed for local development.
