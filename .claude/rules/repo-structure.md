# Repo structure

All application code lives under `src/`.

```
src/
  components/        React components (see components.md)
    ui/              Atomic, reusable primitives — buttons, modals, inputs
                     (often Radix UI wrappers). Not feature-specific.
    <module>/        Components scoped to a feature/module
  routes/            Route/screen entry points (one per screen)
  hooks/             React hooks (useXxx)
  utils/             Shared utility / helper functions
  machines/          XState state machines
  services/          API clients & data/service layer
  test/              Vitest setup & shared test helpers (not feature tests)
  assets/            Imported static assets
```

Feature tests are **not** collected here — they sit in a `test/` subdirectory near
the code they cover (see `testing.md`). `src/test/` holds only global setup
(`setup.ts`) and reusable test helpers.

## Where each file goes

| Kind of file                                  | Location                         |
| --------------------------------------------- | -------------------------------- |
| Atomic UI primitive (button, modal, Radix…)   | `src/components/ui/`             |
| Feature/module-scoped component               | `src/components/<module>/`       |
| Route / screen entry point                    | `src/routes/`                    |
| React hook (`useXxx`)                         | `src/hooks/`                     |
| Shared utility / helper                       | `src/utils/`                     |
| XState machine                                | `src/machines/`                  |
| API client / data-fetching / service          | `src/services/`                  |
| Test (`*.test.ts(x)`)                         | a `test/` subdir near its source (see `testing.md`) |
| Global test setup / shared test helper        | `src/test/`                      |

## Naming

- Component directories & their `.tsx` files: `PascalCase` (`UserCard/UserCard.tsx`).
- Hooks: `camelCase`, prefixed `use` — `useDebounce.ts`.
- Utils / services / machines: `camelCase` — `formatDate.ts`, `authService.ts`,
  `checkoutMachine.ts`.
- Routes: match the screen/route they render.
- Tests: `<name>.test.ts(x)`, matching the file under test.
