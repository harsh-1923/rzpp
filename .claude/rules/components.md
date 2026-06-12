# Component conventions

Every component is its own **PascalCase directory** — under `components/ui/` for
atomic primitives, or `components/<module>/` for feature-scoped components.

```
ComponentName/
  ComponentName.tsx        # the component itself        (required)
  ComponentName.types.ts   # types for this component     (only if needed)
  ComponentName.utils.ts   # helpers used ONLY here       (only if needed)
  index.ts                 # barrel export                (required)
  test/
    ComponentName.test.tsx # the component's tests        (see testing.md)
```

## Rules

- **`index.ts`** is the public surface:
  `export { ComponentName } from './ComponentName'` (re-export its types too if
  present). Import components via the directory (`@/components/ui/Button`), never the
  inner file.
- **`.utils.ts`** is justified *only* when the helper is exclusive to this
  component. Anything reusable belongs in `src/utils/`.
- **`.types.ts`** holds types specific to this component; shared types do not live here.
- **`test/`** is a subdirectory holding the component's tests
  (`test/ComponentName.test.tsx`) — Vitest + React Testing Library, including a
  `jest-axe` check. Tests import the component through its directory barrel
  (`from '..'`) or a sibling file (`from '../ComponentName'`), never a deep path.
  Conventions and coverage live in `testing.md`; accessibility expectations in
  `accessibility.md`.
- A component directory is never without its `index.ts`.
