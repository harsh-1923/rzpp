import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/hooks/useCart'
import type { Product } from '@/services/productService'
import { formatCurrency } from '@/utils/formatCurrency'

export interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { id, title, price, image, category } = product

  return (
    <li className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <Link
        to={`/product/${id}`}
        className="group flex flex-1 flex-col gap-1 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
      >
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="mb-2 aspect-[4/3] w-full rounded-lg object-cover"
        />
        <span className="text-xs uppercase tracking-wide text-slate-400">{category}</span>
        <span className="font-medium text-slate-900 group-hover:underline dark:text-slate-100">
          {title}
        </span>
        <span className="text-sm text-slate-600 dark:text-slate-300">{formatCurrency(price)}</span>
      </Link>
      <div className="p-3 pt-0">
        <Button
          size="sm"
          className="w-full"
          aria-label={`Add ${title} to cart`}
          onClick={() => addItem({ id, title, price, image })}
        >
          Add to cart
        </Button>
      </div>
    </li>
  )
}
