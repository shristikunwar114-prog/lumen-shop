import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ShoppingBag,
  Star,
  Truck,
  Shield,
  RotateCcw,
  ChevronRight,
  Plus,
  Minus,
} from 'lucide-react'
import { useState } from 'react'
import { getProduct, products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import {
  formatCategoryLabel,
  formatPrice,
} from '../lib/format.js'
import ProductCard from '../components/ProductCard.jsx'
import NotFoundPage from './NotFoundPage.jsx'

export default function ProductDetailPage() {
  const { id } = useParams()
  const product = getProduct(id)
  const [activeImage, setActiveImage] = useState(0)
  const [qty, setQty] = useState(1)
  const [justAdded, setJustAdded] = useState(false)
  const { addItem } = useCart()
  const navigate = useNavigate()

  if (!product) return <NotFoundPage />

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const onSale = product.oldPrice && product.oldPrice > product.price
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAdd = () => {
    addItem(product, qty)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1500)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="text-xs text-ink-500">
        <Link to="/" className="hover:text-ink-800">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-ink-800">Shop</Link>
        <span className="mx-2">/</span>
        <Link to={`/shop/${product.category}`} className="hover:text-ink-800">
          {formatCategoryLabel(product.category)}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink-700">{product.title}</span>
      </nav>

      <button
        onClick={() => navigate(-1)}
        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink-600 transition hover:text-ink-900"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        {/* Gallery */}
        <div className="space-y-3">
          <div className={`relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br ${product.accent} shadow-soft`}>
            <img
              src={gallery[activeImage]}
              alt={product.title}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
            <div className="absolute left-4 top-4 flex flex-col gap-2">
              {product.badge && (
                <span className="rounded-full bg-ink-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-soft backdrop-blur">
                  {product.badge}
                </span>
              )}
              {onSale && (
                <span className="rounded-full bg-ink-900 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-soft">
                  Save {Math.round((1 - product.price / product.oldPrice) * 100)}%
                </span>
              )}
            </div>
          </div>
          {gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square overflow-hidden rounded-2xl border-2 transition ${
                    i === activeImage ? 'border-ink-900' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Detail */}
        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-500">
            {product.brand}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
            {product.title}
          </h1>

          <div className="mt-3 flex items-center gap-3 text-sm">
            <div className="inline-flex items-center gap-1 text-ink-700">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? 'fill-ink-900 text-ink-900'
                      : 'text-ink-200'
                  }`}
                />
              ))}
              <span className="ml-1 font-semibold tabular-nums">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-ink-500">
              ({product.reviews.toLocaleString()} reviews)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-100 px-2 py-0.5 text-xs font-semibold text-ink-700">
              <span className="h-1.5 w-1.5 rounded-full bg-ink-900" />
              In stock
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-ink-950 tabular-nums">
              {formatPrice(product.price)}
            </span>
            {onSale && (
              <>
                <span className="text-base text-ink-400 line-through tabular-nums">
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="rounded-full bg-ink-100 px-2 py-0.5 text-xs font-semibold text-ink-700">
                  You save {formatPrice(product.oldPrice - product.price)}
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-base leading-relaxed text-ink-600">
            {product.description}
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {product.features.map((f) => (
              <li
                key={f}
                className="rounded-xl border border-ink-100 bg-white px-3 py-2 text-sm text-ink-700"
              >
                {f}
              </li>
            ))}
          </ul>

          {/* Quantity + add to cart */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-ink-200 bg-white">
              <button
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-11 w-11 place-items-center text-ink-700 transition hover:bg-ink-100"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums">
                {qty}
              </span>
              <button
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                className="grid h-11 w-11 place-items-center text-ink-700 transition hover:bg-ink-100"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className={`btn-primary h-11 px-6 ${
                justAdded ? 'bg-ink-900 hover:bg-ink-800' : ''
              }`}
            >
              {justAdded ? (
                'Added to cart'
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  Add to cart · {formatPrice(product.price * qty)}
                </>
              )}
            </button>
            <Link to="/cart" className="btn-secondary h-11">
              View cart
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Reassurance row */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { Icon: Truck, t: 'Free shipping over $75' },
              { Icon: Shield, t: '2-year warranty' },
              { Icon: RotateCcw, t: '30-day returns' },
            ].map(({ Icon, t }) => (
              <div
                key={t}
                className="flex items-center gap-3 rounded-xl border border-ink-100 bg-white px-3 py-3 text-sm text-ink-700"
              >
                <Icon className="h-4 w-4 text-ink-500" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between">
            <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-500">
              You might also like
            </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-950">
                More from {formatCategoryLabel(product.category)}
              </h2>
            </div>
            <Link
              to={`/shop/${product.category}`}
              className="hidden items-center gap-1 text-sm font-semibold text-ink-700 hover:text-ink-900 sm:inline-flex"
            >
              See all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
