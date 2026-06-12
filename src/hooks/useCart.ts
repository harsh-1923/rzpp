import { useSelector } from '@xstate/react'
import { createContext, useContext } from 'react'
import type { ActorRefFrom } from 'xstate'
import type { cartMachine, CartLineItem, CartProduct } from '@/machines/cartMachine'

export type CartActorRef = ActorRefFrom<typeof cartMachine>

/** Shared by `CartProvider` (sets it) and `useCart` (reads it). */
export const CartActorRefContext = createContext<CartActorRef | null>(null)

export interface UseCartResult {
  items: CartLineItem[]
  /** Total quantity across all lines. */
  itemCount: number
  /** Sum of price × quantity, in rupees. */
  subtotal: number
  addItem: (product: CartProduct, quantity?: number) => void
  removeItem: (id: string) => void
  setQuantity: (id: string, quantity: number) => void
  clear: () => void
}

export function useCart(): UseCartResult {
  const actorRef = useContext(CartActorRefContext)
  if (!actorRef) {
    throw new Error('useCart must be used within a <CartProvider>')
  }

  // Derived values via selectors so consumers re-render only on the slice they read.
  const items = useSelector(actorRef, (snapshot) => snapshot.context.items)
  const itemCount = useSelector(actorRef, (snapshot) =>
    snapshot.context.items.reduce((total, item) => total + item.quantity, 0),
  )
  const subtotal = useSelector(actorRef, (snapshot) =>
    snapshot.context.items.reduce((total, item) => total + item.price * item.quantity, 0),
  )

  return {
    items,
    itemCount,
    subtotal,
    addItem: (product, quantity) => actorRef.send({ type: 'ADD_ITEM', product, quantity }),
    removeItem: (id) => actorRef.send({ type: 'REMOVE_ITEM', id }),
    setQuantity: (id, quantity) => actorRef.send({ type: 'SET_QTY', id, quantity }),
    clear: () => actorRef.send({ type: 'CLEAR' }),
  }
}
