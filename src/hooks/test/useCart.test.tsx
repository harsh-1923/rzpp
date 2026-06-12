import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { CartProvider } from '@/components/cart/CartProvider'
import type { CartProduct } from '@/machines/cartMachine'
import { useCart } from '../useCart'

const apple: CartProduct = { id: 'apple', title: 'Apple', price: 100 }
const mango: CartProduct = { id: 'mango', title: 'Mango', price: 250 }

function wrapper({ children }: { children: ReactNode }) {
  return <CartProvider>{children}</CartProvider>
}

function renderUseCart() {
  return renderHook(() => useCart(), { wrapper })
}

describe('useCart', () => {
  it('throws when used outside a CartProvider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderHook(() => useCart())).toThrow(/within a <CartProvider>/)
  })

  it('starts empty', () => {
    const { result } = renderUseCart()
    expect(result.current.items).toEqual([])
    expect(result.current.itemCount).toBe(0)
    expect(result.current.subtotal).toBe(0)
  })

  it('adds items and derives count + subtotal', () => {
    const { result } = renderUseCart()
    act(() => result.current.addItem(apple, 2))
    act(() => result.current.addItem(mango))
    expect(result.current.itemCount).toBe(3)
    expect(result.current.subtotal).toBe(100 * 2 + 250)
  })

  it('increments an existing item instead of duplicating', () => {
    const { result } = renderUseCart()
    act(() => result.current.addItem(apple))
    act(() => result.current.addItem(apple))
    expect(result.current.items).toHaveLength(1)
    expect(result.current.itemCount).toBe(2)
  })

  it('removes an item', () => {
    const { result } = renderUseCart()
    act(() => result.current.addItem(apple))
    act(() => result.current.removeItem('apple'))
    expect(result.current.items).toEqual([])
  })

  it('sets a quantity and removes the line at zero', () => {
    const { result } = renderUseCart()
    act(() => result.current.addItem(apple))
    act(() => result.current.setQuantity('apple', 4))
    expect(result.current.itemCount).toBe(4)
    act(() => result.current.setQuantity('apple', 0))
    expect(result.current.items).toEqual([])
  })

  it('clears the cart', () => {
    const { result } = renderUseCart()
    act(() => result.current.addItem(apple))
    act(() => result.current.addItem(mango))
    act(() => result.current.clear())
    expect(result.current.items).toEqual([])
  })
})
