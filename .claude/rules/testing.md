# Testing

Tests use **Vitest** + **React Testing Library** in a **jsdom** environment.
Accessibility assertions use **jest-axe**. This file is the source of truth for how
we test; the `auditor` agent enforces it.

## Commands

| Command                 | Purpose                                          |
| ----------------------- | ------------------------------------------------ |
| `npm run test`          | watch mode (local dev)                           |
| `npm run test:run`      | run the suite once (CI / audits)                 |
| `npm run test:coverage` | run once with a V8 coverage report (`coverage/`) |
| `npm run test:types`    | type-check test files (`tsconfig.vitest.json`)   |

## Location & naming

- Tests live in a **`test/` subdirectory** near the code they cover (named
  `<name>.test.ts(x)`), never loose beside the source file:
  - **Directory-per-unit** (components, machines, routes) → a `test/` dir *inside
    the unit*: `Button/test/Button.test.tsx`,
    `machines/cartMachine/test/cartMachine.test.ts`,
    `routes/CartPage/test/CartPage.test.tsx`.
  - **Flat-file groups** (hooks, utils, services) → one `test/` dir at the *group
    root*: `hooks/test/useThing.test.ts`, `utils/test/formatDate.test.ts`,
    `services/test/authService.test.ts`.
  - Exception: the root `src/App.tsx` keeps `src/App.test.tsx` beside it.
  - A test imports its subject one level up — `from '..'` (barrel) or
    `from '../Thing'`.
- Shared test setup lives in `src/test/` (e.g. `src/test/setup.ts`) — not a place
  for feature tests.

## What to test

- **Behaviour, not implementation.** Query by accessible role/name/label
  (`getByRole`, `getByLabelText`); drive interactions with
  `@testing-library/user-event`. Don't assert on class names, internal state, or DOM
  shape.
- **Components**: rendering, user interactions, conditional/edge states, and a11y.
- **Hooks**: use `renderHook`; assert returned values and state transitions.
- **Services**: mock the network (`vi.fn` / `vi.mock`); cover success and error paths.
- **Machines** (XState): assert state transitions and guards for each event.
- Always cover the **happy path, edge cases, and error states** — not just the happy path.

## Accessibility in tests

Every component test should include an axe check:

```tsx
import { axe } from 'jest-axe'

it('has no accessibility violations', async () => {
  const { container } = render(<MyComponent />)
  expect(await axe(container)).toHaveNoViolations()
})
```

See `accessibility.md` for the full standard.

## Coverage

- A feature is not "done" until it ships with tests.
- Target **≥ 80%** statements / functions / lines on new or changed code. The
  percentage is a floor, not the goal — prioritise meaningful behavioural tests over
  chasing the number.
