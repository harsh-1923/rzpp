import Fuse from 'fuse.js'
import { useMemo } from 'react'
import type { Product } from '@/services/productService'

/**
 * Fuzzy-searches products by title (weighted highest), category, and description.
 * The Fuse index is memoized on the product list so it isn't rebuilt per keystroke.
 * An empty query returns the full list unchanged.
 */
export function useProductSearch(products: Product[], query: string): Product[] {
  const fuse = useMemo(
    () =>
      new Fuse(products, {
        keys: [
          { name: 'title', weight: 2 },
          { name: 'category', weight: 1 },
          { name: 'description', weight: 0.5 },
        ],
        threshold: 0.4,
        ignoreLocation: true,
      }),
    [products],
  )

  return useMemo(() => {
    const trimmed = query.trim()
    if (!trimmed) return products
    return fuse.search(trimmed).map((result) => result.item)
  }, [fuse, products, query])
}
