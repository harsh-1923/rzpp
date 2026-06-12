import { screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import type { CartLineItem } from '@/machines/cartMachine'
import { renderWithProviders } from '@/test/testUtils'
import { CartItem } from '../CartItem'

const item: CartLineItem = {
  id: 'p1',
  title: 'Aurora Headphones',
  price: 12999,
  image: 'https://example.test/p1.jpg',
  quantity: 2,
}

describe('CartItem', () => {
  it('shows the title, quantity controls, and the line total', () => {
    renderWithProviders(
      <ul>
        <CartItem item={item} />
      </ul>,
    )
    expect(screen.getByText('Aurora Headphones')).toBeInTheDocument()
    expect(screen.getByText('₹25,998.00')).toBeInTheDocument() // 12999 × 2
    expect(
      screen.getByRole('button', { name: 'Remove Aurora Headphones from cart' }),
    ).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = renderWithProviders(
      <ul>
        <CartItem item={item} />
      </ul>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
