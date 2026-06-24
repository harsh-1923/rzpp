import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { AppLayout } from '@/components/layout/AppLayout'
import { CataloguePage } from '@/routes/CataloguePage'
import { ProductDetailPage } from '@/routes/ProductDetailPage'
import { renderRoutes, renderWithProviders } from '@/test/testUtils'
import { CartPage } from '../CartPage'

const appRoutes = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <CataloguePage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'product/:id', element: <ProductDetailPage /> },
    ],
  },
]

describe('CartPage', () => {
  it('shows an empty state when the cart is empty', () => {
    renderWithProviders(<CartPage />)
    expect(screen.getByRole('heading', { name: /your cart is empty/i })).toBeInTheDocument()
  })

  it('shows a link to the catalogue when the cart is empty', () => {
    renderWithProviders(<CartPage />)
    expect(screen.getByRole('link', { name: /browse the catalogue/i })).toBeInTheDocument()
  })

  it('supports the full add → view → update → remove flow', async () => {
    const user = userEvent.setup()
    renderRoutes(appRoutes, ['/'])

    await user.click(
      await screen.findByRole('button', { name: 'Add Aurora Wireless Headphones to cart' }),
    )

    // Header badge updated → navigate to the cart.
    await user.click(screen.getByRole('link', { name: 'Cart, 1 items' }))
    expect(screen.getByRole('heading', { name: /your cart/i })).toBeInTheDocument()

    const row = screen.getByRole('listitem')
    expect(within(row).getByText('Aurora Wireless Headphones')).toBeInTheDocument()

    // Increase quantity → the row's line total doubles (subtotal matches it too).
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    expect(within(row).getByText('₹25,998.00')).toBeInTheDocument()

    // Remove → empty state returns.
    await user.click(
      screen.getByRole('button', { name: /remove aurora wireless headphones/i }),
    )
    expect(screen.getByRole('heading', { name: /your cart is empty/i })).toBeInTheDocument()
  })

  it('has no accessibility violations (empty state)', async () => {
    const { container } = renderWithProviders(<CartPage />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
