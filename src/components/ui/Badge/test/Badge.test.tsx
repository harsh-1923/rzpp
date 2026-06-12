import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { Badge } from '../Badge'

describe('Badge', () => {
  it('renders the count', () => {
    render(<Badge count={3} />)
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('caps the display at max with a plus', () => {
    render(<Badge count={20} max={9} />)
    expect(screen.getByText('9+')).toBeInTheDocument()
  })

  it('renders nothing when the count is zero', () => {
    const { container } = render(<Badge count={0} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Badge count={5} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
