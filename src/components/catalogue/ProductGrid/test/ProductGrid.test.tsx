import { screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import type { Product } from '@/services/productService'
import { renderWithProviders } from '@/test/testUtils'
import { ProductGrid } from '../ProductGrid'

const products: Product[] = [
  { id: '1', title: 'One', description: 'd', category: 'c', price: 100, image: 'x' },
  { id: '2', title: 'Two', description: 'd', category: 'c', price: 200, image: 'x' },
]

describe('ProductGrid', () => {
  it('renders a card per product', () => {
    renderWithProviders(<ProductGrid products={products} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('shows an empty state when there are no products', () => {
    renderWithProviders(<ProductGrid products={[]} />)
    expect(screen.getByText(/no products match/i)).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = renderWithProviders(<ProductGrid products={products} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
