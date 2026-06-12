---
name: accessibility
description: >-
  Make React components in this repo accessible to WCAG 2.1 AA — semantic HTML,
  keyboard support, focus management, accessible names/roles, headings/landmarks,
  contrast, and reduced motion. Use when building or reviewing any interactive UI
  (buttons, modals, menus, inputs, dialogs, tabs) or when the user mentions a11y,
  ARIA, screen readers, keyboard navigation, or focus. This is the procedure; the
  standard lives in the rules.
---

Make components usable by keyboard and assistive tech, not just the mouse. The
**canonical standard is `.claude/rules/accessibility.md`** (WCAG 2.1 AA) — read it
first; this skill is the procedure for applying and checking it. After a feature is
built, the `auditor` agent reviews accessibility against those rules, and component
tests assert it with `jest-axe`.

## Procedure

1. **Pick the right element.** Semantic HTML first — a real `<button>`, `<a href>`,
   `<label>`, `<nav>`, `<dialog>` gives focus, keyboard behavior, and role for free.
   For complex widgets (menu, dialog, tabs, combobox), wrap a **Radix primitive** in
   `src/components/ui/` rather than reimplementing the keyboard/focus contract. Add
   ARIA only to fill real gaps, per the WAI-ARIA APG.
2. **Meet the requirements** for the control you're building — accessible name,
   keyboard parity, a visible `focus-visible:` ring, focus management (trap on open,
   restore on close), `aria-*` state, image `alt`, form label/error association, and
   a sane heading/landmark structure. The full list is in `accessibility.md`.
3. **Handle the visual layer** (Tailwind v4) — AA contrast (4.5:1 text, 3:1 large /
   UI), never color as the only signal, `motion-reduce:` for non-essential motion,
   and rem-based sizing that survives 200% zoom.
4. **Verify** — keyboard pass (reach and operate every control in logical order,
   focus always visible and never wrongly trapped), the `jest-axe` assertion in the
   component test (see the `add-tests` skill), and `npm run lint`.

## Common fixes

- Icon-only button is silent → add `aria-label`.
- `<div onClick>` → use a real `<button>` (or add `role` + `tabIndex` + key handler).
- Removed outline → replace with a `focus-visible:` ring, don't just delete it.
- Hand-rolled dropdown / modal → swap in the corresponding Radix primitive.
- Async status/toast not announced → wrap in an `aria-live="polite"` region.
- Color-coded status only → add text or an icon alongside the color.
