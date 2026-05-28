import { Link, useParams, useLocation } from 'react-router-dom'
import { Package, Mail, Truck, Home, Receipt } from 'lucide-react'
import { formatPrice } from '../lib/format.js'
import { useMemo } from 'react'

export default function OrderConfirmationPage() {
  const { orderId } = useParams()
  const location = useLocation()
  const order = location.state?.order

  const now = useMemo(() => new Date(), [])
  const expected = useMemo(
    () => new Date(now.getTime() + 1000 * 60 * 60 * 24 * 3),
    [now],
  )

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-ink-100 bg-white p-8 text-center shadow-soft sm:p-12">
        <div className="mx-auto grid h-16 w-16 animate-fade-in place-items-center rounded-full bg-ink-900 text-white shadow-soft">
          <Package className="h-7 w-7" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
          Thanks — order placed.
        </h1>
        <p className="mx-auto mt-2 max-w-md text-ink-500">
          A receipt is on its way to your inbox. Your order is a mock one (no real
          money moved), but everything else works.
        </p>

        <div className="mx-auto mt-8 inline-flex flex-col items-center gap-1 rounded-2xl border border-ink-100 bg-ink-50 px-6 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-500">
            Order number
          </p>
          <p className="font-display text-2xl font-bold tracking-tight text-ink-950">
            {orderId}
          </p>
        </div>

        {/* Timeline */}
        <ol className="mx-auto mt-10 grid max-w-md gap-4 text-left">
          {[
            {
              Icon: Receipt,
              title: 'Order placed',
              detail: now.toLocaleString(),
              done: true,
            },
            {
              Icon: Mail,
              title: 'Confirmation email sent',
              detail: 'Check your inbox for a receipt.',
              done: true,
            },
            {
              Icon: Package,
              title: 'Packed at the warehouse',
              detail: 'Usually within 1 business day.',
              done: false,
            },
            {
              Icon: Truck,
              title: 'Out for delivery',
              detail: `Estimated by ${expected.toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
              })}`,
              done: false,
            },
          ].map(({ Icon, title, detail, done }, i) => (
            <li
              key={title}
              className={`flex items-start gap-3 rounded-xl border p-3 ${
                done
                  ? 'border-ink-200 bg-ink-50'
                  : 'border-ink-100 bg-white'
              }`}
            >
              <span
                className={`grid h-9 w-9 place-items-center rounded-full ${
                  done
                    ? 'bg-ink-900 text-white'
                    : 'bg-ink-100 text-ink-500'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-ink-500">{detail}</p>
              </div>
              {!done && (
                <span className="ml-auto rounded-full bg-ink-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-600">
                  Step {i + 1}
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-secondary">
            <Home className="h-4 w-4" /> Home
          </Link>
          <Link to="/shop" className="btn-primary">
            Keep shopping
          </Link>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-ink-500">
        {order?.total != null ? (
          <>
            Total charged (mock):{' '}
            <span className="font-semibold text-ink-700">
              {formatPrice(order.total)}
            </span>{' '}
            · {order.itemCount}{' '}
            {order.itemCount === 1 ? 'item' : 'items'}
          </>
        ) : (
          <>Thanks for testing the Lumen demo.</>
        )}
      </p>
    </div>
  )
}
