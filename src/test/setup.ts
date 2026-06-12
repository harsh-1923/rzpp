import '@testing-library/jest-dom/vitest'
import { afterEach, expect } from 'vitest'
import { cleanup } from '@testing-library/react'
import { toHaveNoViolations } from 'jest-axe'

// Adds the `toHaveNoViolations()` matcher used for accessibility assertions.
expect.extend(toHaveNoViolations)

// Unmount React trees between tests so the DOM doesn't leak across cases.
afterEach(() => {
  cleanup()
})
