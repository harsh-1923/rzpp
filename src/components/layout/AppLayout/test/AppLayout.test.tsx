import { screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { renderRoutes } from '@/test/testUtils'
import { AppLayout } from '../AppLayout'

const routes = [
  {
    path: '/',
    element: <AppLayout />,
    children: [{ index: true, element: <p>Home content</p> }],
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

  it('has no accessibility violations', async () => {
    const { container } = renderRoutes(routes, ['/'])
    await screen.findByRole('button', { name: /notifications/i })
    expect(await axe(container)).toHaveNoViolations()
  })
})
