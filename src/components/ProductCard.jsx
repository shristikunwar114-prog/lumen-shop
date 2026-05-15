import { Link } from 'react-router-dom'
import { Star, Plus } from 'lucide-react'
import { formatPrice, formatCategoryLabel } from '../lib/format.js'
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  const onSale = product.oldPrice && product.oldPrice > product.price

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
    >
      <div className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-br ${product.accent}`}>
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-ink-900/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-soft backdrop-blur">
              {product.badge}
            </span>
          )}
          {onSale && (
            <span className="rounded-full bg-ink-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-soft">
              Save {Math.round((1 - product.price / product.oldPrice) * 100)}%
            </span>
          )}
        </div>

        <button
          onClick={handleAdd}
          aria-label={`Add ${product.title} to cart`}
          className={`absolute bottom-3 right-3 inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold shadow-soft transition ${
            justAdded
              ? 'bg-ink-900 text-white'
              : 'bg-white/95 text-ink-900 hover:bg-ink-900 hover:text-white'
          }`}
        >
          {justAdded ? 'Added' : (
            <>
              <Plus className="h-4 w-4" /> Add
            </>
          )}
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
          {product.brand} · {formatCategoryLabel(product.category)}
        </p>
        <h3 className="line-clamp-1 text-sm font-semibold text-ink-900">
          {product.title}
        </h3>
        <div className="mt-1 flex items-center gap-1 text-xs text-ink-500">
          <Star className="h-3.5 w-3.5 fill-ink-900 text-ink-900" />
          <span className="font-medium text-ink-700 tabular-nums">
            {product.rating.toFixed(1)}
          </span>
          <span>({product.reviews.toLocaleString()})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-bold text-ink-900 tabular-nums">
            {formatPrice(product.price)}
          </span>
          {onSale && (
            <span className="text-xs text-ink-400 line-through tabular-nums">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
