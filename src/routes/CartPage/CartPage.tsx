import { Link } from 'react-router'
import { CartItem } from '@/components/cart/CartItem'
import { CartSummary } from '@/components/cart/CartSummary'
import { useCart } from '@/hooks/useCart'

export function CartPage() {
  const { items } = useCart()

  if (items.length === 0) {
    return (
      <section className="py-16 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Your cart is empty</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Add something from the catalogue to get started.
        </p>
        <Link to="/" className="mt-4 inline-block text-sky-600 underline">
          Browse the catalogue
        </Link>
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight">Your cart</h1>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>
      <CartSummary />
    </section>
  )
}
