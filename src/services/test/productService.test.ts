import { describe, expect, it } from 'vitest'
import { getProductById, getProducts } from '../productService'

describe('productService', () => {
  it('returns the catalogue', () => {
    expect(getProducts().length).toBeGreaterThan(0)
  })

  it('finds a product by id', () => {
    const first = getProducts()[0]
    expect(getProductById(first.id)).toEqual(first)
  })

  it('returns undefined for an unknown id', () => {
    expect(getProductById('does-not-exist')).toBeUndefined()
  })
})
