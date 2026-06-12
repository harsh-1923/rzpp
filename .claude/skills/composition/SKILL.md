---
name: composition
description: >-
  Build complex React components by composing small primitives rather than piling
  on props/config. Use when creating a non-trivial component (modal, menu, card,
  form, data table, multi-part widget), when a component is growing a long props
  list or boolean flags, or when the user mentions compound components, slots,
  render props, asChild, or "make this composable".
---

Favor **composition over configuration**. A component that keeps sprouting boolean
props (`hasHeader`, `showIcon`, `isCompact`, `variantWithFooter`) is a signal to
break it into composable parts the consumer assembles. Build complex UI by
combining small, focused primitives — the way this repo's `components/ui/` atoms
are meant to be used.

## Decide what to build, and where

- **Atomic primitive** (Button, Input, Dialog, Menu) → `src/components/ui/`.
  Generic, reusable, not tied to any feature.
- **Feature-scoped composition** (CheckoutSummary, UserProfileCard) →
  `src/components/<module>/`. Composes `ui/` atoms plus feature logic.
- Each is its own PascalCase directory with an `index.ts` barrel — follow
  `.claude/rules/components.md`. **Before creating files or moving things, confirm
  placement with the `repo-auditor` agent.**

## Composition patterns (pick the lightest that fits)

1. **`children` first.** The simplest composition. Accept and render `children`
   instead of a `content` prop. Let the consumer supply structure.
2. **Compound components** — for multi-part widgets with shared state
   (`<Tabs><Tabs.List><Tabs.Trigger/></Tabs.List><Tabs.Panel/></Tabs>`).
   Share state through React Context created inside the parent; each part reads it
   via a small `useXContext()` hook that throws if used outside the parent. Attach
   parts as `Tabs.Trigger = Trigger` and export the namespace from `index.ts`.
   This keeps related markup grouped while the parent owns state.
3. **Slots / named regions.** When a layout has fixed regions (header/body/footer),
   expose them as sub-components or `ReactNode` props (`header`, `footer`) rather
   than a wall of booleans.
4. **`asChild` / `Slot` (Radix).** To let a component render *as* a different
   element while keeping its behavior/props (e.g. a Button that is really a link),
   use Radix's `Slot` so props merge onto the child instead of wrapping it. Prefer
   this over a `component`/`as` prop for primitives.
5. **Render props / function children** — only when the consumer needs the
   component's internal state to render (`{(state) => ...}`). Use sparingly; prefer
   compound components or a hook for most cases.
6. **Extract logic into a hook.** When state/behavior is reusable independent of
   markup, pull it into `src/hooks/useThing.ts` and let multiple compositions share
   it. Separates "how it behaves" from "how it looks".

## Principles

- **Single responsibility.** Each primitive does one thing; complexity lives in how
  they're combined, not inside one mega-component.
- **Open for extension.** Forward `className` (merge, don't overwrite) and spread
  remaining props (`...rest`) onto the root element with `React.forwardRef` so
  consumers can style, attach refs, and pass `aria-*`/`data-*` through.
- **Variants over flags.** For visual variations, use a typed `variant`/`size` prop
  (a union, mapped to Tailwind classes) instead of many independent booleans.
- **Type the public surface** in `ComponentName.types.ts`; keep helpers used only
  here in `ComponentName.utils.ts` (anything reusable belongs in `src/utils/`).
- **Don't break accessibility when composing.** Preserve the roles, names, and
  focus behavior of the parts (see the `accessibility` skill); keyboard contracts
  must survive composition.

## Smell test — reach for composition when

- A component has more than ~3 boolean layout/visibility props.
- Props named `xContent`, `xElement`, `renderX` are multiplying.
- You're conditionally rendering big chunks based on flags the parent passes.
- Two components are 80% the same with a flag switching behavior — extract the
  shared primitive and compose the differences.

## Verify

Compose, then confirm it holds together: `npm run build` (type-check + bundle) and
`npm run lint`. Add tests for the assembled behavior via the `add-tests` skill.
