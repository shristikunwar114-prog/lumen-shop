import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  Plus,
  Minus,
  Shield,
  Truck,
} from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../lib/format.js'

export default function CartPage() {
  const { items, subtotal, shipping, tax, total, setQty, removeItem, count } =
    useCart()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ink-100 text-ink-500">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink-950">
          Your cart is empty.
        </h1>
        <p className="mt-2 text-ink-500">
          Browse the catalog and add a few things you’ll like.
        </p>
        <Link to="/shop" className="btn-primary mt-6">
          Shop the collection <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
            Your cart
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {count} {count === 1 ? 'item' : 'items'} · review and check out.
          </p>
        </div>
        <Link
          to="/shop"
          className="hidden items-center gap-1 text-sm font-semibold text-ink-700 hover:text-ink-900 sm:inline-flex"
        >
          Keep shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap gap-4 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft sm:flex-nowrap"
            >
              <Link
                to={`/product/${item.id}`}
                className={`h-32 w-32 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${item.accent || 'from-ink-100 to-ink-200'}`}
              >
                <img
                  src={item.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                      {item.brand || 'Lumen'}
                    </p>
                    <Link
                      to={`/product/${item.id}`}
                      className="line-clamp-2 font-semibold text-ink-900 hover:underline"
                    >
                      {item.title}
                    </Link>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="inline-flex items-center gap-1 rounded-full border border-ink-200 px-2 py-1 text-xs text-ink-500 transition hover:border-ink-300 hover:text-ink-900"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-ink-200">
                    <button
                      onClick={() => setQty(item.id, item.qty - 1)}
                      aria-label="Decrease"
                      className="grid h-8 w-8 place-items-center text-ink-700 hover:bg-ink-100"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => setQty(item.id, item.qty + 1)}
                      aria-label="Increase"
                      className="grid h-8 w-8 place-items-center text-ink-700 hover:bg-ink-100"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-bold tabular-nums">
                      {formatPrice(item.price * item.qty)}
                    </p>
                    <p className="text-xs text-ink-500 tabular-nums">
                      {formatPrice(item.price)} each
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="h-fit rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
          <h2 className="font-display text-lg font-bold tracking-tight text-ink-950">
            Order summary
          </h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">Subtotal</dt>
              <dd className="font-medium tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">Shipping</dt>
              <dd className="font-medium tabular-nums">
                {shipping === 0 ? 'Free' : formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-500">Tax (8%)</dt>
              <dd className="font-medium tabular-nums">{formatPrice(tax)}</dd>
            </div>
            <div className="my-2 h-px bg-ink-100" />
            <div className="flex items-center justify-between">
              <dt className="font-display text-base font-bold">Total</dt>
              <dd className="font-display text-xl font-bold tabular-nums">
                {formatPrice(total)}
              </dd>
            </div>
          </dl>

          {subtotal < 75 && subtotal > 0 && (
            <p className="mt-3 rounded-xl bg-ink-50 px-3 py-2 text-xs font-medium text-ink-700">
              Add {formatPrice(75 - subtotal)} more for free shipping.
            </p>
          )}

          <Link to="/checkout" className="btn-primary mt-5 w-full">
            Checkout securely <ArrowRight className="h-4 w-4" />
          </Link>

          <div className="mt-5 grid grid-cols-2 gap-2 text-xs text-ink-600">
            <div className="flex items-center gap-2 rounded-xl bg-ink-50 px-3 py-2">
              <Truck className="h-3.5 w-3.5" /> Free returns
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-ink-50 px-3 py-2">
              <Shield className="h-3.5 w-3.5" /> Secure payment
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
