import { Button } from '@/components/ui/Button'
import { cardSurfaceClass } from '@/components/ui/Card'
import { useCart } from '@/hooks/useCart'
import { formatCurrency } from '@/utils/formatCurrency'

export function CartSummary() {
  const { itemCount, subtotal, clear } = useCart()

  return (
    <div className={`flex flex-col gap-3 p-4 ${cardSurfaceClass}`}>
      <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
        <span>Items</span>
        <span className="tabular-nums">{itemCount}</span>
      </div>
      <div className="flex items-center justify-between text-lg font-semibold text-slate-900 dark:text-slate-100">
        <span>Subtotal</span>
        <span className="tabular-nums">{formatCurrency(subtotal)}</span>
      </div>
      <Button variant="secondary" disabled={itemCount === 0} onClick={clear}>
        Clear cart
      </Button>
    </div>
  )
}
