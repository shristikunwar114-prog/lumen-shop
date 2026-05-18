import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ShoppingBag, Search, Menu, X } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import CartDrawer from './CartDrawer.jsx'
import { categories } from '../data/products.js'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop all' },
  { to: '/shop/tech', label: 'Tech' },
  { to: '/shop/audio', label: 'Audio' },
  { to: '/shop/home', label: 'Home' },
]

export default function Header() {
  const { count, openDrawer } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const onSearch = (e) => {
    e.preventDefault()
    if (!q.trim()) return navigate('/shop')
    const term = q.trim().toLowerCase()
    navigate(`/shop?q=${encodeURIComponent(term)}`)
    setQ('')
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink-100/80 bg-ink-50/80 backdrop-blur supports-[backdrop-filter]:bg-ink-50/70">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-ink-900 text-white shadow-soft">
              <span className="h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-ink-900">
              Lumen
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-ink-900 text-white'
                      : 'text-ink-700 hover:bg-ink-100 hover:text-ink-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <form
              onSubmit={onSearch}
              className="hidden items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1.5 transition focus-within:border-ink-400 lg:flex"
            >
              <Search className="h-4 w-4 text-ink-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                type="search"
                placeholder="Search products…"
                className="w-44 bg-transparent text-sm outline-none placeholder:text-ink-400"
              />
            </form>

            <button
              onClick={openDrawer}
              aria-label={`Open cart with ${count} items`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 transition hover:bg-ink-100"
            >
              <ShoppingBag className="h-4 w-4" />
              {count > 0 && (
                <span
                  key={count}
                  className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ink-900 px-1 text-[11px] font-bold text-white shadow-soft animate-fade-in"
                >
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div id="mobile-nav" className="border-t border-ink-100 bg-white md:hidden">
            <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
              <form onSubmit={onSearch} className="mb-3 flex items-center gap-2 rounded-full border border-ink-200 bg-ink-50 px-3 py-2">
                <Search className="h-4 w-4 text-ink-400" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  type="search"
                  placeholder="Search products…"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-ink-400"
                />
              </form>
              <ul className="space-y-1">
                {[{ to: '/', label: 'Home' }, ...categories.slice(1).map((c) => ({
                  to: `/shop/${c.slug}`,
                  label: c.label,
                }))].map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-xl px-3 py-2 text-sm font-medium transition ${
                          isActive
                            ? 'bg-ink-900 text-white'
                            : 'text-ink-700 hover:bg-ink-100'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </header>
      <CartDrawer />
    </>
  )
}
