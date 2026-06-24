import { CartItem } from '@/components/cart/CartItem'
import { CartSummary } from '@/components/cart/CartSummary'
import { EmptyState } from '@/components/ui/EmptyState'
import { useCart } from '@/hooks/useCart'

export function CartPage() {
  const { items } = useCart()

  if (items.length === 0) {
    return (
      <EmptyState
        heading="Your cart is empty"
        message="Add something from the catalogue to get started."
        linkTo="/"
        linkLabel="Browse the catalogue"
      />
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
