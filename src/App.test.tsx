import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the catalogue at the index route', async () => {
    render(<App />)
    expect(
      await screen.findByRole('heading', { level: 1, name: /catalogue/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'rzpp store' })).toBeInTheDocument()
  })

  it('renders the notification bell', async () => {
    render(<App />)
    expect(await screen.findByRole('button', { name: /notifications/i })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<App />)
    await screen.findByRole('heading', { level: 1, name: /catalogue/i })
    await screen.findByRole('button', { name: /notifications/i })
    expect(await axe(container)).toHaveNoViolations()
  })
})
