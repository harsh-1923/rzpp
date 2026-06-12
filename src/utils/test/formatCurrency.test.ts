import { describe, expect, it } from 'vitest'
import { formatCurrency } from '../formatCurrency'

describe('formatCurrency', () => {
  it('formats whole rupees with the ₹ symbol', () => {
    const result = formatCurrency(1500)
    expect(result).toContain('₹')
    expect(result).toContain('1,500')
  })

  it('uses the Indian grouping system (lakhs)', () => {
    expect(formatCurrency(129900)).toContain('1,29,900')
  })

  it('falls back to zero for non-finite input', () => {
    expect(formatCurrency(Number.NaN)).toBe(formatCurrency(0))
    expect(formatCurrency(Number.POSITIVE_INFINITY)).toBe(formatCurrency(0))
  })
})
