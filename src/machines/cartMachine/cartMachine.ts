import { assign, setup } from 'xstate'
import type { CartContext, CartEvent, CartLineItem } from './cartMachine.types'

/**
 * A deliberately simple cart store: a single `active` state whose context holds
 * the line items. Each event is an `assign` mutation. The value here is modelling
 * cart mutations as a finite-state actor (persistable, inspectable) — not in
 * inventing extra states the cart doesn't have.
 */
export const cartMachine = setup({
  types: {
    context: {} as CartContext,
    events: {} as CartEvent,
  },
  actions: {
    addItem: assign({
      items: ({ context, event }): CartLineItem[] => {
        if (event.type !== 'ADD_ITEM') return context.items
        const qty = Math.max(1, Math.floor(event.quantity ?? 1))
        const existing = context.items.find((item) => item.id === event.product.id)
        // Adding an item already in the cart increments its quantity rather than
        // creating a duplicate line.
        if (existing) {
          return context.items.map((item) =>
            item.id === event.product.id
              ? { ...item, quantity: item.quantity + qty }
              : item,
          )
        }
        return [...context.items, { ...event.product, quantity: qty }]
      },
    }),
    removeItem: assign({
      items: ({ context, event }): CartLineItem[] =>
        event.type === 'REMOVE_ITEM'
          ? context.items.filter((item) => item.id !== event.id)
          : context.items,
    }),
    setQuantity: assign({
      items: ({ context, event }): CartLineItem[] => {
        if (event.type !== 'SET_QTY') return context.items
        const qty = Math.floor(event.quantity)
        // A quantity of zero (or less) removes the line entirely.
        if (qty <= 0) return context.items.filter((item) => item.id !== event.id)
        return context.items.map((item) =>
          item.id === event.id ? { ...item, quantity: qty } : item,
        )
      },
    }),
    clear: assign({ items: (): CartLineItem[] => [] }),
  },
}).createMachine({
  /** @xstate-layout N4IgpgJg5mDOIC5QGMCGAnALgOlczAlgG5gDEAggCKUD6AkgCoCiAsgNoAMAuoqAA4B7WAUICAdrxAAPRAFYA7NnkAWWauUaAnAA4OCgGwAaEAE9EAZn2KAjMvnWOHTfPnnl+gEwBfL8bRZcfGIyACVWAHkANSZ6ZnZuSUFhUQkkaURlD2MzBA97bG15D3NXZScPWVl9Hz8MHDxCElIAZSYGGgBFBgBNTh40pJECcUkZBFlzbGtrcw9NWRmFj0zNbMRreX1sWWd9VW1lab3Nat8Qf3qgpoBhABkmchC+xKEhkbSx+Q5sTTm9PJK9g8HHMawQ2ms2Fmc2s2gBHBU5lkPjOYgEEDgkguL2Sw1SoDGAFojKZEITZD9NFTqTTqeYauc6oFGmAcW98ekEPIKcDtCVrJpYScQfIwe5FJkhRxtHyNJUUV4gA */
  id: 'cart',
  context: { items: [] },
  initial: 'active',
  states: {
    active: {
      on: {
        ADD_ITEM: { actions: 'addItem' },
        REMOVE_ITEM: { actions: 'removeItem' },
        SET_QTY: { actions: 'setQuantity' },
        CLEAR: { actions: 'clear' },
      },
    },
  },
})
