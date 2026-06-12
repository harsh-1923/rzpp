import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Product } from '@/services/productService'
import { useProductSearch } from '../useProductSearch'

const products: Product[] = [
  { id: '1', title: 'Laptop', description: 'a portable computer', category: 'Computers', price: 100, image: '' },
  { id: '2', title: 'Headphones', description: 'over-ear audio', category: 'Audio', price: 50, image: '' },
  { id: '3', title: 'Desk Lamp', description: 'led lighting', category: 'Home', price: 20, image: '' },
]

describe('useProductSearch', () => {
  it('returns all products for an empty / whitespace query', () => {
    const { result } = renderHook(() => useProductSearch(products, '   '))
    expect(result.current).toHaveLength(3)
  })

  it('fuzzy-matches a typo in the title', () => {
    const { result } = renderHook(() => useProductSearch(products, 'labtop'))
    expect(result.current.some((p) => p.title === 'Laptop')).toBe(true)
  })

  it('matches on category', () => {
    const { result } = renderHook(() => useProductSearch(products, 'audio'))
    expect(result.current.map((p) => p.title)).toContain('Headphones')
  })
})
