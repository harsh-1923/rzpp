import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { useCart } from '@/hooks/useCart'
import { renderRoutes } from '@/test/testUtils'
import { AppLayout } from '../AppLayout'

function SeedButton() {
  const { addItem } = useCart()
  return (
    <button
      type="button"
      onClick={() => addItem({ id: 'p1', title: 'Item', price: 100, image: '' }, 3)}
    >
      seed
    </button>
  )
}

const routes = [
  {
    path: '/',
    element: <AppLayout />,
    children: [{ index: true, element: <p>Home content</p> }],
  },
]

const routesWithSeed = [
  {
    path: '/',
    element: <AppLayout />,
    children: [{ index: true, element: <SeedButton /> }],
  },
]

describe('AppLayout', () => {
  it('renders header navigation and the routed outlet', async () => {
    renderRoutes(routes, ['/'])
    expect(screen.getByRole('link', { name: 'rzpp store' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Cart' })).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: /notifications/i })).toBeInTheDocument()
    expect(screen.getByText('Home content')).toBeInTheDocument()
  })

  it('renders the main landmark wrapping the outlet', async () => {
    renderRoutes(routes, ['/'])
    await screen.findByRole('button', { name: /notifications/i })
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('updates the cart link label when items are added', async () => {
    const user = userEvent.setup()
    renderRoutes(routesWithSeed, ['/'])
    await screen.findByRole('button', { name: /notifications/i })

    expect(screen.getByRole('link', { name: 'Cart' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'seed' }))
    expect(screen.getByRole('link', { name: 'Cart, 3 items' })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = renderRoutes(routes, ['/'])
    await screen.findByRole('button', { name: /notifications/i })
    expect(await axe(container)).toHaveNoViolations()
  })
})
