# Accessibility

Target: **WCAG 2.1 AA**. Accessibility is a requirement, not an enhancement. This
file is the source of truth; the `auditor` agent enforces it, and component tests
assert it via jest-axe (see `testing.md`).

## Rules

- **Semantic HTML first.** Use the right element (`button`, `a`, `nav`, `main`,
  `ul`, `label`, headings) before reaching for ARIA. A `<div onClick>` is not a button.
- **Accessible names.** Every interactive element has a discernible name:
  - Buttons / links: visible text, or `aria-label` when icon-only.
  - Inputs: an associated `<label>` (`htmlFor`/`id`), or `aria-label` /
    `aria-labelledby`.
  - Images: meaningful `alt`; decorative images use `alt=""`; decorative icons use
    `aria-hidden="true"`.
- **Keyboard.** Everything operable by mouse is operable by keyboard. Don't remove
  focus outlines without a visible replacement; keep a logical tab order; manage
  focus for modals/dialogs/menus (trap while open, restore on close).
- **ARIA only when needed.** Reach for it only when semantic HTML can't express the
  intent. Use correct roles/states (`aria-expanded`, `aria-selected`,
  `aria-current`); never apply a role that contradicts the element.
- **Headings & landmarks.** One logical heading hierarchy (no skipped levels); wrap
  regions in landmarks (`header`, `nav`, `main`, `footer`).
- **Color & contrast.** Text meets AA contrast (4.5:1 normal, 3:1 large). Never use
  color as the only signal — pair it with text or an icon.
- **Forms.** Associate labels, group related fields (`fieldset`/`legend`), and link
  error messages to inputs (`aria-describedby`, `aria-invalid`).
- **Motion.** Respect `prefers-reduced-motion` for non-essential animation.

## How it's checked

- **Automated**: `jest-axe` in component tests catches a large class of violations.
- **Review**: axe can't catch everything — focus order, genuinely meaningful names,
  keyboard flows, contrast in context. The `auditor` reviews these against the rules
  above.
