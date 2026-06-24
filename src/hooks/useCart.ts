import { useSelector } from '@xstate/react'
import type { ActorRefFrom } from 'xstate'
import type { cartMachine, CartLineItem, CartProduct } from '@/machines/cartMachine'
import { createSafeContext } from '@/utils/createSafeContext'

export type CartActorRef = ActorRefFrom<typeof cartMachine>

const [CartContext, useCartActor] = createSafeContext<CartActorRef>(
  'useCart',
  'CartProvider',
)

export { CartContext as CartActorRefContext }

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
  const actorRef = useCartActor()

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
