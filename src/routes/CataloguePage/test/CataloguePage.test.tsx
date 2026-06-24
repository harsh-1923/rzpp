import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '@/test/testUtils'
import { CataloguePage } from '../CataloguePage'

describe('CataloguePage', () => {
  it('renders the heading, search, and products', () => {
    renderWithProviders(<CataloguePage />)
    expect(screen.getByRole('heading', { level: 1, name: /catalogue/i })).toBeInTheDocument()
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
    expect(screen.getByText('Pulse Smartwatch')).toBeInTheDocument()
  })

  it('filters the grid as the user types (debounced)', async () => {
    const user = userEvent.setup()
    renderWithProviders(<CataloguePage />)

    await user.type(screen.getByRole('searchbox'), 'aurora')

    await waitFor(() =>
      expect(screen.queryByText('Pulse Smartwatch')).not.toBeInTheDocument(),
    )
    expect(screen.getByText('Aurora Wireless Headphones')).toBeInTheDocument()
  })

  it('shows all products again after clearing the search', async () => {
    const user = userEvent.setup()
    renderWithProviders(<CataloguePage />)

    await user.type(screen.getByRole('searchbox'), 'aurora')
    await waitFor(() =>
      expect(screen.queryByText('Pulse Smartwatch')).not.toBeInTheDocument(),
    )

    await user.clear(screen.getByRole('searchbox'))
    await waitFor(() =>
      expect(screen.getByText('Pulse Smartwatch')).toBeInTheDocument(),
    )
    expect(screen.getByText('Aurora Wireless Headphones')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = renderWithProviders(<CataloguePage />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
