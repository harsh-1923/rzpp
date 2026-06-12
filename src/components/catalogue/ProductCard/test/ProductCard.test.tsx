import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { useCart } from '@/hooks/useCart'
import type { Product } from '@/services/productService'
import { renderWithProviders } from '@/test/testUtils'
import { ProductCard } from '../ProductCard'

const product: Product = {
  id: 'p1',
  title: 'Aurora Headphones',
  description: 'Noise cancelling',
  category: 'Audio',
  price: 12999,
  image: 'https://example.test/p1.jpg',
}

function CartCount() {
  const { itemCount } = useCart()
  return <output aria-label="cart count">{itemCount}</output>
}

describe('ProductCard', () => {
  it('links to the detail page and shows the price', () => {
    renderWithProviders(
      <ul>
        <ProductCard product={product} />
      </ul>,
    )
    expect(screen.getByRole('link', { name: /aurora headphones/i })).toHaveAttribute(
      'href',
      '/product/p1',
    )
    expect(screen.getByText('₹12,999.00')).toBeInTheDocument()
  })

  it('adds the product to the cart', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <>
        <ul>
          <ProductCard product={product} />
        </ul>
        <CartCount />
      </>,
    )

    await user.click(screen.getByRole('button', { name: 'Add Aurora Headphones to cart' }))
    expect(screen.getByLabelText('cart count')).toHaveTextContent('1')
  })

  it('has no accessibility violations', async () => {
    const { container } = renderWithProviders(
      <ul>
        <ProductCard product={product} />
      </ul>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
