import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoutes } from '@/test/testUtils'
import { ProductDetailPage } from '../ProductDetailPage'

const routes = [{ path: '/product/:id', element: <ProductDetailPage /> }]

describe('ProductDetailPage', () => {
  it('renders the product for a valid id', () => {
    renderRoutes(routes, ['/product/p1'])
    expect(
      screen.getByRole('heading', { level: 1, name: 'Aurora Wireless Headphones' }),
    ).toBeInTheDocument()
  })

  it('updates the local quantity before adding', async () => {
    const user = userEvent.setup()
    renderRoutes(routes, ['/product/p1'])
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('shows a not-found state for an unknown id', () => {
    renderRoutes(routes, ['/product/nope'])
    expect(screen.getByRole('heading', { name: /product not found/i })).toBeInTheDocument()
  })
})
