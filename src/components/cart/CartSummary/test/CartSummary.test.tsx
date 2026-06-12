import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { useCart } from '@/hooks/useCart'
import { renderWithProviders } from '@/test/testUtils'
import { CartSummary } from '../CartSummary'

function Harness() {
  const { addItem } = useCart()
  return (
    <>
      <button type="button" onClick={() => addItem({ id: 'p1', title: 'A', price: 100, image: '' }, 2)}>
        seed
      </button>
      <CartSummary />
    </>
  )
}

describe('CartSummary', () => {
  it('reflects the cart total and clears it', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Harness />)

    // Empty to start.
    expect(screen.getByText('₹0.00')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Clear cart' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'seed' }))
    expect(screen.getByText('₹200.00')).toBeInTheDocument() // 100 × 2

    await user.click(screen.getByRole('button', { name: 'Clear cart' }))
    expect(screen.getByText('₹0.00')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Clear cart' })).toBeDisabled()
  })
})
