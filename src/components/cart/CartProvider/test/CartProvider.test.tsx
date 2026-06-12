import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createActor } from 'xstate'
import { useCart } from '@/hooks/useCart'
import { cartMachine } from '@/machines/cartMachine'
import * as cartStorage from '@/utils/cartStorage'
import { CartProvider } from '../CartProvider'

vi.mock('@/utils/cartStorage', () => ({
  loadCartSnapshot: vi.fn(() => undefined),
  saveCartSnapshot: vi.fn(),
  clearCartSnapshot: vi.fn(),
}))

function persistedCartWith(...ids: string[]) {
  const actor = createActor(cartMachine).start()
  ids.forEach((id) =>
    actor.send({ type: 'ADD_ITEM', product: { id, title: id, price: 100 } }),
  )
  return actor.getPersistedSnapshot()
}

function Consumer() {
  const { items, itemCount, addItem } = useCart()
  return (
    <div>
      <output aria-label="item count">{itemCount}</output>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
      <button type="button" onClick={() => addItem({ id: 'apple', title: 'Apple', price: 100 })}>
        Add apple
      </button>
    </div>
  )
}

beforeEach(() => {
  vi.mocked(cartStorage.loadCartSnapshot).mockReturnValue(undefined)
  vi.mocked(cartStorage.saveCartSnapshot).mockClear()
})

describe('CartProvider', () => {
  it('renders its children', () => {
    render(
      <CartProvider>
        <Consumer />
      </CartProvider>,
    )
    expect(screen.getByRole('button', { name: /add apple/i })).toBeInTheDocument()
  })

  it('hydrates the cart from the persisted snapshot', () => {
    vi.mocked(cartStorage.loadCartSnapshot).mockReturnValue(persistedCartWith('apple'))
    render(
      <CartProvider>
        <Consumer />
      </CartProvider>,
    )
    expect(screen.getByRole('listitem')).toHaveTextContent('apple')
    expect(screen.getByLabelText('item count')).toHaveTextContent('1')
  })

  it('persists the cart when it changes', async () => {
    const user = userEvent.setup()
    render(
      <CartProvider>
        <Consumer />
      </CartProvider>,
    )
    await user.click(screen.getByRole('button', { name: /add apple/i }))
    expect(cartStorage.saveCartSnapshot).toHaveBeenCalled()
  })
})
