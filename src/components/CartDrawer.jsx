import { Link } from 'react-router-dom'
import { X, Trash2, ArrowRight, ImageIcon } from 'lucide-react'
import { useEffect } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../lib/format.js'

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    removeItem,
    setQty,
    subtotal,
    count,
  } = useCart()

  useEffect(() => {
    if (!isDrawerOpen) return
    const onKey = (e) => e.key === 'Escape' && closeDrawer()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isDrawerOpen, closeDrawer])

  return (
    <div
      aria-hidden={!isDrawerOpen}
      className={`fixed inset-0 z-50 ${
        isDrawerOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div
        onClick={closeDrawer}
        className={`absolute inset-0 bg-ink-950/40 backdrop-blur-sm transition-opacity duration-300 ${
          isDrawerOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
          <div>
            <p className="font-display text-lg font-bold tracking-tight">
              Your cart
            </p>
            <p className="text-xs text-ink-500">
              {count} {count === 1 ? 'item' : 'items'} ·{' '}
              {formatPrice(subtotal)}
            </p>
          </div>
          <button
            onClick={closeDrawer}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 text-ink-600 transition hover:bg-ink-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-ink-100 text-ink-500">
                <ImageIcon className="h-6 w-6" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold">
                Your cart is quiet
              </p>
              <p className="mt-1 max-w-[24ch] text-sm text-ink-500">
                Add a few favorites and they’ll show up here ready to check out.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="btn-primary mt-6"
              >
                Browse the shop
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 rounded-2xl border border-ink-100 bg-white p-3"
                >
                  <div className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${item.accent || 'from-ink-100 to-ink-200'}`}>
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="truncate text-sm font-semibold text-ink-900">
                      {item.title}
                    </p>
                    <p className="text-xs text-ink-500">
                      {formatPrice(item.price)} each
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-ink-200 bg-white">
                        <button
                          onClick={() => setQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="grid h-7 w-7 place-items-center text-ink-700 hover:bg-ink-100"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm font-medium tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => setQty(item.id, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="grid h-7 w-7 place-items-center text-ink-700 hover:bg-ink-100"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 transition hover:text-ink-900"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-ink-100 bg-ink-50/70 px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-600">Subtotal</span>
              <span className="font-semibold tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-500">
              Shipping & taxes calculated at checkout.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                onClick={closeDrawer}
                className="btn-secondary"
              >
                Keep shopping
              </button>
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="btn-primary"
              >
                View cart
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Link
              to="/checkout"
              onClick={closeDrawer}
              className="btn-primary mt-2 w-full"
            >
              Checkout · {formatPrice(subtotal)}
            </Link>
          </div>
        )}
      </aside>
    </div>
  )
}
