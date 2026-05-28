import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  CreditCard,
  Lock,
  ArrowRight,
  Truck,
  Package,
} from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../lib/format.js'

const PROMOS = {
  LUMEN10: 0.1,
  FIRST: 0.15,
}

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, subtotal, shipping, tax, total, clear } = useCart()

  const [form, setForm] = useState({
    email: '',
    name: '',
    address: '',
    city: '',
    zip: '',
    country: 'United States',
    card: '',
    expiry: '',
    cvc: '',
    promo: '',
  })
  const [step, setStep] = useState('form') // 'form' | 'processing' | 'done'
  const [errors, setErrors] = useState({})

  const promoApplied = useMemo(() => {
    const code = form.promo.trim().toUpperCase()
    return PROMOS[code] ?? 0
  }, [form.promo])

  const discount = +(subtotal * promoApplied).toFixed(2)
  const grandTotal = +(subtotal - discount + shipping + tax).toFixed(2)

  if (items.length === 0 && step !== 'done') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink-950">
          Nothing to check out.
        </h1>
        <p className="mt-2 text-ink-500">Add an item to your cart first.</p>
        <Link to="/shop" className="btn-primary mt-6">
          Browse the shop <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.email.includes('@')) e.email = 'Enter a valid email.'
    if (form.name.trim().length < 2) e.name = 'Add your full name.'
    if (form.address.trim().length < 4) e.address = 'Add a shipping address.'
    if (form.city.trim().length < 2) e.city = 'Add a city.'
    if (!/^\d{4,6}$/.test(form.zip)) e.zip = 'Add a valid postal code.'
    if (form.card.replace(/\s+/g, '').length < 12)
      e.card = 'Enter a valid card number.'
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) e.expiry = 'Use MM/YY format.'
    if (!/^\d{3,4}$/.test(form.cvc)) e.cvc = '3–4 digits.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setStep('processing')
    const id = 'LM-' + Math.random().toString(36).slice(2, 8).toUpperCase()
    const order = {
      id,
      total: grandTotal,
      itemCount: items.reduce((n, i) => n + i.qty, 0),
    }
    setTimeout(() => {
      clear()
      navigate(`/order/${id}`, { state: { order } })
    }, 1400)
  }

  if (step === 'processing') {
    return (
      <div className="mx-auto grid min-h-[60vh] max-w-md place-items-center px-4 text-center">
        <div>
          <div className="mx-auto grid h-16 w-16 animate-pulse-soft place-items-center rounded-full bg-ink-900 text-white">
            <Lock className="h-6 w-6" />
          </div>
          <p className="mt-6 font-display text-2xl font-bold">Processing…</p>
          <p className="mt-1 text-sm text-ink-500">
            Authorizing your payment (mock).
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
        Checkout
      </h1>
      <p className="mt-1 text-sm text-ink-500">
        Mock checkout · No real charges.
      </p>

      <form
        onSubmit={submit}
        className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr]"
        noValidate
      >
        <div className="space-y-6">
          {/* Contact */}
          <section className="rounded-2xl border border-ink-100 bg-white p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold tracking-tight">
              Contact
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field
                name="email"
                label="Email"
                placeholder="you@lumen.shop"
                value={form.email}
                onChange={onChange}
                error={errors.email}
              />
              <Field
                name="name"
                label="Full name"
                placeholder="Jane Doe"
                value={form.name}
                onChange={onChange}
                error={errors.name}
              />
            </div>
          </section>

          {/* Shipping */}
          <section className="rounded-2xl border border-ink-100 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold tracking-tight">
                Shipping address
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-ink-900 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                <Truck className="h-3 w-3" /> Free over $75
              </span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field
                  name="address"
                  label="Street address"
                  placeholder="123 Aurora Ave."
                  value={form.address}
                  onChange={onChange}
                  error={errors.address}
                />
              </div>
              <Field
                name="city"
                label="City"
                placeholder="San Francisco"
                value={form.city}
                onChange={onChange}
                error={errors.city}
              />
              <Field
                name="zip"
                label="ZIP / Postal"
                placeholder="94110"
                value={form.zip}
                onChange={onChange}
                error={errors.zip}
              />
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Country
                </label>
                <select
                  name="country"
                  value={form.country}
                  onChange={onChange}
                  className="mt-2 w-full rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-ink-400"
                >
                  {['United States', 'Canada', 'United Kingdom', 'Germany', 'Japan'].map(
                    (c) => (
                      <option key={c}>{c}</option>
                    ),
                  )}
                </select>
              </div>
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-2xl border border-ink-100 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold tracking-tight">
                Payment
              </h2>
              <span className="inline-flex items-center gap-1 text-xs text-ink-500">
                <Lock className="h-3.5 w-3.5" /> Mock & encrypted
              </span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field
                  name="card"
                  label="Card number"
                  placeholder="4242 4242 4242 4242"
                  value={form.card}
                  onChange={onChange}
                  error={errors.card}
                  inputMode="numeric"
                  icon={<CreditCard className="h-4 w-4 text-ink-400" />}
                />
              </div>
              <Field
                name="expiry"
                label="Expiry"
                placeholder="MM/YY"
                value={form.expiry}
                onChange={onChange}
                error={errors.expiry}
              />
              <Field
                name="cvc"
                label="CVC"
                placeholder="123"
                value={form.cvc}
                onChange={onChange}
                error={errors.cvc}
              />
              <div className="sm:col-span-2">
                <Field
                  name="promo"
                  label="Promo code (optional)"
                  placeholder="Try LUMEN10 or FIRST"
                  value={form.promo}
                  onChange={onChange}
                />
                {promoApplied > 0 && (
                  <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-ink-900 px-2.5 py-1 text-xs font-semibold text-white">
                    Promo applied ·{' '}
                    {Math.round(promoApplied * 100)}% off
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold tracking-tight">
              Your order
            </h2>
            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  <div className={`h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br ${item.accent || 'from-ink-100 to-ink-200'}`}>
                    <img src={item.image} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{item.title}</p>
                    <p className="text-xs text-ink-500">Qty {item.qty}</p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2 border-t border-ink-100 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-500">Subtotal</dt>
                <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-ink-700">
                  <dt>Discount</dt>
                  <dd className="tabular-nums">− {formatPrice(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-ink-500">Shipping</dt>
                <dd className="tabular-nums">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Tax</dt>
                <dd className="tabular-nums">{formatPrice(tax)}</dd>
              </div>
              <div className="my-2 h-px bg-ink-100" />
              <div className="flex items-baseline justify-between">
                <dt className="font-display text-base font-bold">Total</dt>
                <dd className="font-display text-2xl font-bold tabular-nums">
                  {formatPrice(grandTotal)}
                </dd>
              </div>
            </dl>

            <button type="submit" className="btn-primary mt-5 w-full">
              Pay {formatPrice(grandTotal)}
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ink-500">
              <Package className="h-3.5 w-3.5" /> This is a demo · no real charges.
            </p>
          </div>
        </aside>
      </form>
    </div>
  )
}

function Field({
  name,
  label,
  placeholder,
  value,
  onChange,
  error,
  type = 'text',
  icon,
}) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold uppercase tracking-wider text-ink-500">
        {label}
      </span>
      <div
        className={`mt-2 flex items-center gap-2 rounded-xl border bg-white px-3 py-2.5 transition focus-within:border-ink-400 ${
          error ? 'border-ink-300' : 'border-ink-200'
        }`}
      >
        {icon}
        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          type={type}
          className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
        />
      </div>
      {error && (
        <p className="mt-1 text-xs font-semibold text-ink-900">{error}</p>
      )}
    </label>
  )
}
