import { describe, expect, it } from 'vitest'
import { createActor } from 'xstate'
import { cartMachine } from '../cartMachine'
import type { CartProduct } from '../cartMachine.types'

const apple: CartProduct = { id: 'apple', title: 'Apple', price: 100 }
const mango: CartProduct = { id: 'mango', title: 'Mango', price: 250 }

function startCart() {
  const actor = createActor(cartMachine)
  actor.start()
  return actor
}

describe('cartMachine', () => {
  it('starts empty in the active state', () => {
    const actor = startCart()
    expect(actor.getSnapshot().value).toBe('active')
    expect(actor.getSnapshot().context.items).toEqual([])
  })

  it('adds a new item with a default quantity of 1', () => {
    const actor = startCart()
    actor.send({ type: 'ADD_ITEM', product: apple })
    expect(actor.getSnapshot().context.items).toEqual([{ ...apple, quantity: 1 }])
  })

  it('adds with an explicit quantity', () => {
    const actor = startCart()
    actor.send({ type: 'ADD_ITEM', product: apple, quantity: 3 })
    expect(actor.getSnapshot().context.items[0].quantity).toBe(3)
  })

  it('increments quantity instead of duplicating an existing item', () => {
    const actor = startCart()
    actor.send({ type: 'ADD_ITEM', product: apple, quantity: 2 })
    actor.send({ type: 'ADD_ITEM', product: apple })
    const { items } = actor.getSnapshot().context
    expect(items).toHaveLength(1)
    expect(items[0].quantity).toBe(3)
  })

  it('clamps a non-positive add quantity to 1', () => {
    const actor = startCart()
    actor.send({ type: 'ADD_ITEM', product: apple, quantity: 0 })
    expect(actor.getSnapshot().context.items[0].quantity).toBe(1)
  })

  it('keeps separate lines for different products', () => {
    const actor = startCart()
    actor.send({ type: 'ADD_ITEM', product: apple })
    actor.send({ type: 'ADD_ITEM', product: mango })
    expect(actor.getSnapshot().context.items).toHaveLength(2)
  })

  it('removes an item by id', () => {
    const actor = startCart()
    actor.send({ type: 'ADD_ITEM', product: apple })
    actor.send({ type: 'ADD_ITEM', product: mango })
    actor.send({ type: 'REMOVE_ITEM', id: 'apple' })
    expect(actor.getSnapshot().context.items.map((i) => i.id)).toEqual(['mango'])
  })

  it('updates the quantity of an item', () => {
    const actor = startCart()
    actor.send({ type: 'ADD_ITEM', product: apple })
    actor.send({ type: 'SET_QTY', id: 'apple', quantity: 5 })
    expect(actor.getSnapshot().context.items[0].quantity).toBe(5)
  })

  it('removes the line when quantity is set to zero or below', () => {
    const actor = startCart()
    actor.send({ type: 'ADD_ITEM', product: apple })
    actor.send({ type: 'SET_QTY', id: 'apple', quantity: 0 })
    expect(actor.getSnapshot().context.items).toEqual([])
  })

  it('clears the whole cart', () => {
    const actor = startCart()
    actor.send({ type: 'ADD_ITEM', product: apple })
    actor.send({ type: 'ADD_ITEM', product: mango })
    actor.send({ type: 'CLEAR' })
    expect(actor.getSnapshot().context.items).toEqual([])
  })
})
