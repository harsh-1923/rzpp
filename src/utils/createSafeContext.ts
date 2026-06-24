import { createContext, useContext } from 'react'

/**
 * Creates a React context paired with a hook that throws when used outside the
 * provider. Eliminates the repeated `createContext<T | null>(null)` + guard
 * pattern.
 */
export function createSafeContext<T>(hookName: string, providerName: string) {
  const Context = createContext<T | null>(null)

  function useSafeContext(): T {
    const value = useContext(Context)
    if (!value) {
      throw new Error(`${hookName} must be used within a <${providerName}>`)
    }
    return value
  }

  return [Context, useSafeContext] as const
}
