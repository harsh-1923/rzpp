/** A product that can be added to the cart. */
export interface CartProduct {
  id: string
  title: string
  /** Unit price in INR (rupees). */
  price: number
  image?: string
}

/** A product in the cart together with its quantity. */
export interface CartLineItem extends CartProduct {
  quantity: number
}

export interface CartContext {
  items: CartLineItem[]
}

export type CartEvent =
  | { type: 'ADD_ITEM'; product: CartProduct; quantity?: number }
  | { type: 'REMOVE_ITEM'; id: string }
  | { type: 'SET_QTY'; id: string; quantity: number }
  | { type: 'CLEAR' }
