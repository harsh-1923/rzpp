import { useState } from 'react'
import { ProductGrid } from '@/components/catalogue/ProductGrid'
import { SearchBar } from '@/components/catalogue/SearchBar'
import { useDebounce } from '@/hooks/useDebounce'
import { useProductSearch } from '@/hooks/useProductSearch'
import { getProducts } from '@/services/productService'

const products = getProducts()

export function CataloguePage() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 200)
  const results = useProductSearch(products, debouncedQuery)

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold tracking-tight">Catalogue</h1>
        <SearchBar value={query} onChange={setQuery} />
      </div>
      <ProductGrid products={results} />
    </section>
  )
}
