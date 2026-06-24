import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { useCart } from '@/hooks/useCart'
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

  it('renders a placeholder when the item has no image', () => {
    const noImageItem: CartLineItem = { ...item, image: '' }
    renderWithProviders(
      <ul>
        <CartItem item={noImageItem} />
      </ul>,
    )
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('renders the product image when one is provided', () => {
    renderWithProviders(
      <ul>
        <CartItem item={item} />
      </ul>,
    )
    const img = screen.getByRole('img', { name: 'Aurora Headphones' })
    expect(img).toHaveAttribute('src', 'https://example.test/p1.jpg')
  })

  it('displays the unit price', () => {
    renderWithProviders(
      <ul>
        <CartItem item={item} />
      </ul>,
    )
    expect(screen.getByText('₹12,999.00')).toBeInTheDocument()
  })

  it('provides an accessible quantity stepper label', () => {
    renderWithProviders(
      <ul>
        <CartItem item={item} />
      </ul>,
    )
    expect(
      screen.getByRole('group', { name: 'Quantity for Aurora Headphones' }),
    ).toBeInTheDocument()
  })

  it('calls removeItem when the remove button is clicked', async () => {
    const user = userEvent.setup()

    function Harness() {
      const { addItem, items } = useCart()
      return (
        <>
          <button
            type="button"
            onClick={() =>
              addItem({ id: 'p1', title: 'Aurora Headphones', price: 12999, image: '' })
            }
          >
            seed
          </button>
          <ul>
            {items.map((i) => (
              <CartItem key={i.id} item={i} />
            ))}
          </ul>
        </>
      )
    }

    renderWithProviders(<Harness />)
    await user.click(screen.getByRole('button', { name: 'seed' }))
    expect(screen.getByText('Aurora Headphones')).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Remove Aurora Headphones from cart' }),
    )
    expect(screen.queryByText('Aurora Headphones')).not.toBeInTheDocument()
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
