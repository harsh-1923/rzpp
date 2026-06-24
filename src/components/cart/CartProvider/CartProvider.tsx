import { useActorRef } from '@xstate/react'
import { useEffect, useMemo, type ReactNode } from 'react'
import type { Snapshot } from 'xstate'
import { CartActorRefContext } from '@/hooks/useCart'
import { cartMachine } from '@/machines/cartMachine'
import { clearCartSnapshot, loadCartSnapshot, saveCartSnapshot } from '@/utils/cartStorage'

interface CartProviderProps {
  children: ReactNode
}

/**
 * Loads the persisted snapshot, discarding it (and clearing storage) if
 * hydration would throw — e.g. the snapshot was written by an older machine
 * version whose context shape no longer matches.
 */
function safeLoadSnapshot(): Snapshot<unknown> | undefined {
  const snapshot = loadCartSnapshot()
  if (!snapshot) return undefined
  try {
    cartMachine.resolveState(snapshot as Parameters<typeof cartMachine.resolveState>[0])
    return snapshot
  } catch (error) {
    console.warn('[CartProvider] Discarding incompatible stored snapshot', error)
    clearCartSnapshot()
    return undefined
  }
}

/**
 * Owns the cart actor for the app. Hydrates from the persisted localStorage
 * snapshot on mount and writes every subsequent change back, so the cart survives
 * a refresh.
 */
export function CartProvider({ children }: CartProviderProps) {
  const snapshot = useMemo(() => safeLoadSnapshot(), [])
  const actorRef = useActorRef(cartMachine, { snapshot })

  useEffect(() => {
    const subscription = actorRef.subscribe(() => {
      saveCartSnapshot(actorRef.getPersistedSnapshot())
    })
    return () => subscription.unsubscribe()
  }, [actorRef])

  return <CartActorRefContext.Provider value={actorRef}>{children}</CartActorRefContext.Provider>
}
