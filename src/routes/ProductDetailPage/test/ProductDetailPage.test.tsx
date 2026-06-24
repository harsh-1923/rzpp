import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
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

  it('shows the product image, price, and description', () => {
    renderRoutes(routes, ['/product/p1'])
    expect(screen.getByRole('img', { name: 'Aurora Wireless Headphones' })).toBeInTheDocument()
    expect(screen.getByText('₹12,999.00')).toBeInTheDocument()
    expect(screen.getByText(/active noise cancellation/i)).toBeInTheDocument()
  })

  it('shows the product category', () => {
    renderRoutes(routes, ['/product/p1'])
    expect(screen.getByText('Audio')).toBeInTheDocument()
  })

  it('updates the local quantity before adding', async () => {
    const user = userEvent.setup()
    renderRoutes(routes, ['/product/p1'])
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('has an add-to-cart button', () => {
    renderRoutes(routes, ['/product/p1'])
    expect(screen.getByRole('button', { name: /add to cart/i })).toBeInTheDocument()
  })

  it('shows a not-found state for an unknown id', () => {
    renderRoutes(routes, ['/product/nope'])
    expect(screen.getByRole('heading', { name: /product not found/i })).toBeInTheDocument()
  })

  it('shows a back link on the not-found state', () => {
    renderRoutes(routes, ['/product/nope'])
    expect(screen.getByRole('link', { name: /back to catalogue/i })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = renderRoutes(routes, ['/product/p1'])
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no accessibility violations on the not-found page', async () => {
    const { container } = renderRoutes(routes, ['/product/nope'])
    expect(await axe(container)).toHaveNoViolations()
  })
})
