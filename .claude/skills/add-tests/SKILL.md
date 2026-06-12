---
name: add-tests
description: >-
  Write and run component/unit tests in this repo using Vitest + React Testing
  Library + jsdom, with a jest-axe accessibility check in component tests. Use when
  adding tests for a component, hook, util, service, or machine, when the user asks
  to "add tests", "write a test", or improve coverage, or when wiring up the test
  runner. This is the procedure; the canonical conventions live in the rules.
---

Write and run tests for code in this repo. The **canonical conventions are
`.claude/rules/testing.md`** (toolchain, setup, location/naming, jest-axe, coverage
targets) — read it first; this skill is the procedure for applying them. After a
feature is built, the `auditor` agent checks coverage against those rules.

## Procedure

1. **Confirm the runner is wired.** You need a `test` block in `vite.config.ts`, a
   `src/test/setup.ts`, `tsconfig.vitest.json`, and `jest-axe` installed. If
   anything is missing, do the one-time setup described in `testing.md` first — and
   confirm `src/test/` placement with the `repo-auditor` agent.
2. **Place the test beside its source** per `testing.md`:
   `ComponentName/ComponentName.test.tsx` inside the component directory,
   `src/hooks/useThing.test.ts`, `src/utils/formatX.test.ts`, etc. Shared setup and
   helpers go in `src/test/`.
3. **Write it:**
   - Import via the directory barrel (`@/components/ui/Button`), never the inner file.
   - Query by role + accessible name (`getByRole` → `getByLabelText` → `getByText`
     → `getByTestId` last); drive interaction with `@testing-library/user-event`.
   - Assert behavior, not implementation. Mock at the boundary (network/services).
   - Cover the meaningful paths: happy, empty/loading/error, edge cases, and
     keyboard/disabled behavior.
   - **Component tests include a `jest-axe` assertion**
     (`expect(await axe(container)).toHaveNoViolations()`) — see the `accessibility`
     skill and `accessibility.md`.
   - Hooks: `renderHook`, wrapping updates in `act`. Async: prefer `findBy*` /
     `waitFor` over manual timers.
4. **Run and verify.** `npm test` (watch) while iterating, `npm run test:run` for a
   one-shot, `npm run test:coverage` for the report. A change isn't done until tests
   pass and `npm run build`, `npm run lint`, and `npm run test:types` are green.
   Target ≥ 80% statements on new or changed code (a floor, not the goal).
