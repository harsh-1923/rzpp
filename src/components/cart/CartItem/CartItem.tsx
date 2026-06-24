import { Button } from '@/components/ui/Button'
import { cardSurfaceClass } from '@/components/ui/Card'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { useCart } from '@/hooks/useCart'
import type { CartLineItem } from '@/machines/cartMachine'
import { formatCurrency } from '@/utils/formatCurrency'

export interface CartItemProps {
  item: CartLineItem
}

export function CartItem({ item }: CartItemProps) {
  const { setQuantity, removeItem } = useCart()
  const { id, title, price, image, quantity } = item

  return (
    <li className={`flex items-center gap-3 p-3 ${cardSurfaceClass}`}>
      {image ? (
        <img src={image} alt={title} className="h-16 w-16 shrink-0 rounded-lg object-cover" />
      ) : (
        <div aria-hidden="true" className="h-16 w-16 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800" />
      )}

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-slate-900 dark:text-slate-100">{title}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{formatCurrency(price)}</p>
      </div>

      <QuantityStepper
        value={quantity}
        onChange={(next) => setQuantity(id, next)}
        label={`Quantity for ${title}`}
      />

      <p className="w-24 shrink-0 text-right font-medium tabular-nums text-slate-900 dark:text-slate-100">
        {formatCurrency(price * quantity)}
      </p>

      <Button
        size="sm"
        variant="ghost"
        aria-label={`Remove ${title} from cart`}
        onClick={() => removeItem(id)}
      >
        Remove
      </Button>
    </li>
  )
}
