import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Snapshot } from 'xstate'
import { clearCartSnapshot, loadCartSnapshot, saveCartSnapshot } from '../cartStorage'

const fakeSnapshot = { status: 'active', value: 'active' } as unknown as Snapshot<unknown>

/** Minimal in-memory localStorage so these tests don't depend on jsdom storage quirks. */
function createMemoryStorage(): Storage {
  let store: Record<string, string> = {}
  return {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, value) => {
      store[key] = String(value)
    },
    removeItem: (key) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    },
    key: (index) => Object.keys(store)[index] ?? null,
    get length() {
      return Object.keys(store).length
    },
  }
}

beforeEach(() => {
  vi.stubGlobal('localStorage', createMemoryStorage())
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('cartStorage', () => {
  it('returns undefined when nothing is stored', () => {
    expect(loadCartSnapshot()).toBeUndefined()
  })

  it('round-trips a saved snapshot', () => {
    saveCartSnapshot(fakeSnapshot)
    expect(loadCartSnapshot()).toEqual(fakeSnapshot)
  })

  it('clears a stored snapshot', () => {
    saveCartSnapshot(fakeSnapshot)
    clearCartSnapshot()
    expect(loadCartSnapshot()).toBeUndefined()
  })

  it('returns undefined (does not throw) on corrupt JSON', () => {
    localStorage.setItem('rzpp.cart.v1', '{not valid json')
    expect(loadCartSnapshot()).toBeUndefined()
  })

  it('swallows write errors (e.g. quota exceeded)', () => {
    vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => saveCartSnapshot(fakeSnapshot)).not.toThrow()
  })

  it('swallows read errors', () => {
    vi.spyOn(localStorage, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(loadCartSnapshot()).toBeUndefined()
  })

  it('swallows errors when clearing', () => {
    vi.spyOn(localStorage, 'removeItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(() => clearCartSnapshot()).not.toThrow()
  })
})
