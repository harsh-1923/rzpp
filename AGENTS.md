# AGENTS.md

Guidance for AI coding agents working in this repository. This is the canonical,
tool-agnostic project guide. Tool-specific files (e.g. `CLAUDE.md`) import from here.

## Project

`rzpp` — a React + Vite single-page app styled with Tailwind CSS.

## Stack

| Concern    | Choice                                   |
| ---------- | ---------------------------------------- |
| Framework  | React 19                                 |
| Build tool | Vite 8                                   |
| Language   | TypeScript                               |
| Styling    | Tailwind CSS v4 (`@tailwindcss/vite`)    |
| Package mgr| npm                                      |

## Commands

```bash
npm run dev           # start the dev server with HMR
npm run build         # type-check (tsc -b) then production build to dist/
npm run preview       # serve the production build locally
npm run lint          # run eslint
npm run test          # Vitest in watch mode
npm run test:run      # run the test suite once
npm run test:coverage # run tests once with a coverage report
```

## Conventions

- **Styling**: use Tailwind utility classes. Tailwind v4 is configured via the Vite
  plugin and a single `@import "tailwindcss";` in `src/index.css` — there is no
  `tailwind.config.js` or PostCSS config. Add design tokens with `@theme` in CSS.
- **Components**: function components with hooks; TypeScript for all source files.
- **Entry points**: `index.html` → `src/main.tsx` → `src/App.tsx`.
- **Verify before done**: run `npm run build` (it type-checks and bundles) and
  `npm run lint` before considering a change complete.

## Repo layout & conventions

```
src/         Application code — see .claude/rules/repo-structure.md for the layout
public/      Static assets served as-is
.claude/     Agentic config: rules/ (conventions), agents/, skills/, hooks/, commands/
```

**All repo-structure, file-placement, and component conventions live in
`.claude/rules/`** — that directory is the single source of truth. They are enforced
by the `repo-auditor` agent: before creating files, adding components, or moving
things, consult it (and sub-agents must do the same).
