import 'vitest'

// jest-axe ships Jest-style matcher types; re-declare for Vitest's `expect`.
declare module 'vitest' {
  interface Assertion {
    toHaveNoViolations(): void
  }
  interface AsymmetricMatchersContaining {
    toHaveNoViolations(): void
  }
}
