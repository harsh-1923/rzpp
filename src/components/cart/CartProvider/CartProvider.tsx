import { useActorRef } from '@xstate/react'
import { useEffect, type ReactNode } from 'react'
import { CartActorRefContext } from '@/hooks/useCart'
import { cartMachine } from '@/machines/cartMachine'
import { loadCartSnapshot, saveCartSnapshot } from '@/utils/cartStorage'

interface CartProviderProps {
  children: ReactNode
}

/**
 * Owns the cart actor for the app. Hydrates from the persisted localStorage
 * snapshot on mount and writes every subsequent change back, so the cart survives
 * a refresh.
 */
export function CartProvider({ children }: CartProviderProps) {
  const actorRef = useActorRef(cartMachine, { snapshot: loadCartSnapshot() })

  useEffect(() => {
    const subscription = actorRef.subscribe(() => {
      saveCartSnapshot(actorRef.getPersistedSnapshot())
    })
    return () => subscription.unsubscribe()
  }, [actorRef])

  return <CartActorRefContext.Provider value={actorRef}>{children}</CartActorRefContext.Provider>
}
