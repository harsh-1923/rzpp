import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it, vi } from 'vitest'
import { QuantityStepper } from '../QuantityStepper'

describe('QuantityStepper', () => {
  it('increments and decrements through onChange', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<QuantityStepper value={2} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }))
    expect(onChange).toHaveBeenCalledWith(3)

    await user.click(screen.getByRole('button', { name: 'Decrease quantity' }))
    expect(onChange).toHaveBeenCalledWith(1)
  })

  it('disables decrement at the minimum', () => {
    render(<QuantityStepper value={1} onChange={() => {}} />)
    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <QuantityStepper value={3} onChange={() => {}} label="Quantity for item" />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
