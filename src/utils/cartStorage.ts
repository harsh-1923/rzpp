import type { Snapshot } from 'xstate'

/** Versioned key so a future context-shape change can't rehydrate stale data. */
const STORAGE_KEY = 'rzpp.cart.v1'

function isSnapshotLike(value: unknown): value is Snapshot<unknown> {
  return typeof value === 'object' && value !== null && 'status' in value && 'value' in value
}

/**
 * Best-effort persistence of the cart actor's snapshot. All access is guarded:
 * corrupt JSON, quota errors, or an unavailable `localStorage` must never break
 * the app — they just mean the cart starts empty.
 */
export function loadCartSnapshot(): Snapshot<unknown> | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return undefined

    const parsed: unknown = JSON.parse(raw)
    if (!isSnapshotLike(parsed)) {
      console.warn('[cartStorage] Ignoring stored snapshot: unexpected shape')
      return undefined
    }
    return parsed
  } catch (error) {
    console.warn('[cartStorage] Failed to load snapshot', error)
    return undefined
  }
}

export function saveCartSnapshot(snapshot: Snapshot<unknown>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
  } catch (error) {
    console.warn('[cartStorage] Failed to save snapshot', error)
  }
}

export function clearCartSnapshot(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.warn('[cartStorage] Failed to clear snapshot', error)
  }
}
