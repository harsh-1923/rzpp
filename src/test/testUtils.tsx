import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { createMemoryRouter, MemoryRouter, RouterProvider, type RouteObject } from 'react-router'
import { CartProvider } from '@/components/cart/CartProvider'

/** Render UI that uses <Link> / cart within a memory router + CartProvider. */
export function renderWithProviders(ui: ReactElement, initialEntries: string[] = ['/']) {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </CartProvider>,
  )
}

/** Render route elements (supports `:params`) within a memory data router + CartProvider. */
export function renderRoutes(routes: RouteObject[], initialEntries: string[]) {
  const router = createMemoryRouter(routes, { initialEntries })
  return render(
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>,
  )
}
