import type { Snapshot } from 'xstate'

/** Versioned key so a future context-shape change can't rehydrate stale data. */
const STORAGE_KEY = 'rzpp.cart.v1'

/**
 * Best-effort persistence of the cart actor's snapshot. All access is guarded:
 * corrupt JSON, quota errors, or an unavailable `localStorage` must never break
 * the app — they just mean the cart starts empty.
 */
export function loadCartSnapshot(): Snapshot<unknown> | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return undefined
    return JSON.parse(raw) as Snapshot<unknown>
  } catch {
    return undefined
  }
}

export function saveCartSnapshot(snapshot: Snapshot<unknown>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
  } catch {
    // Ignore — persistence is non-essential.
  }
}

export function clearCartSnapshot(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore.
  }
}
