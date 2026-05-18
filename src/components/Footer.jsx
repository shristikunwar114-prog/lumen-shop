import { Link } from 'react-router-dom'
import { Github, Twitter, Instagram, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-ink-950 text-ink-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>

          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-ink-900 text-white">
              <span className="h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="font-display text-lg font-bold text-white">
              Lumen
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-ink-400">
            A curated marketplace for design-conscious goods, built with care.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {[Twitter, Instagram, Github].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-9 w-9 place-items-center rounded-full border border-ink-800 text-ink-300 transition hover:border-ink-700 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-400">
            Shop
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: '/shop', label: 'All products' },
              { to: '/shop/tech', label: 'Tech' },
              { to: '/shop/audio', label: 'Audio' },
              { to: '/shop/home', label: 'Home' },
              { to: '/shop/wearables', label: 'Wearables' },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-ink-300 transition hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-400">
            Help
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              'Shipping & returns',
              'Order tracking',
              'Warranty',
              'Contact support',
              'FAQ',
            ].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="text-ink-300 transition hover:text-white"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-400">
            Newsletter
          </h4>
          <p className="mt-4 text-sm text-ink-300">
            New drops, restocks, and quiet 10% codes — once a fortnight.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex items-center gap-2 rounded-full border border-ink-800 bg-ink-900 pl-4"
          >
            <Mail className="h-4 w-4 text-ink-500" />
            <input
              type="email"
              placeholder="you@lumen.shop"
              className="flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-ink-500"
            />
            <button
              type="submit"
              className="m-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink-900 transition hover:bg-ink-100"
            >
              Join
            </button>
          </form>
          <p className="mt-2 text-[11px] text-ink-500">
            We’ll never spam. Unsubscribe anytime.
          </p>
        </div>
      </div>
      <div className="border-t border-ink-800/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-ink-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Lumen Goods, Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-ink-300">Privacy</a>
            <a href="#" className="hover:text-ink-300">Terms</a>
            <a href="#" className="hover:text-ink-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
