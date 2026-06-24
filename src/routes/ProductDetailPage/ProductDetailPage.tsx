import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { useCart } from '@/hooks/useCart'
import { getProductById } from '@/services/productService'
import { formatCurrency } from '@/utils/formatCurrency'

export function ProductDetailPage() {
  const { id } = useParams()
  const product = id ? getProductById(id) : undefined
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <EmptyState
        heading="Product not found"
        message="We couldn't find the product you were looking for."
        linkTo="/"
        linkLabel="Back to catalogue"
      />
    )
  }

  return (
    <article className="grid gap-8 md:grid-cols-2">
      <img
        src={product.image}
        alt={product.title}
        className="w-full rounded-xl object-cover"
      />
      <div className="flex flex-col gap-4">
        <Link to="/" className="text-sm text-sky-600 hover:underline">
          ← Catalogue
        </Link>
        <span className="text-xs uppercase tracking-wide text-slate-400">{product.category}</span>
        <h1 className="text-2xl font-bold tracking-tight">{product.title}</h1>
        <p className="text-xl font-semibold">{formatCurrency(product.price)}</p>
        <p className="text-slate-600 dark:text-slate-300">{product.description}</p>
        <div className="mt-2 flex items-center gap-3">
          <QuantityStepper value={quantity} onChange={setQuantity} />
          <Button
            onClick={() =>
              addItem(
                {
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  image: product.image,
                },
                quantity,
              )
            }
          >
            Add to cart
          </Button>
        </div>
      </div>
    </article>
  )
}
