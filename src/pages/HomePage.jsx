import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Tag,
  Shield,
  Truck,
  RotateCcw,
  Headphones,
  Camera,
  Lamp,
  Watch,
  Briefcase,
} from 'lucide-react'
import { categories, getFeatured } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { formatCategoryLabel } from '../lib/format.js'

const categoryArt = {
  tech: Camera,
  audio: Headphones,
  home: Lamp,
  wearables: Watch,
  office: Briefcase,
  accessories: Tag,
}

export default function HomePage() {
  const featured = getFeatured(8)
  const story = featured.slice(0, 3)

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-700 shadow-soft">
              New collection · Spring drop
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
              Goods worth{' '}
              <span className="text-ink-950">keeping.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-600">
              A small, opinionated catalog of the kind of objects you’ll still
              want on your desk a decade from now. No dropshipping. No garbage.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/shop" className="btn-primary">
                Shop the collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/shop/audio" className="btn-secondary">
                Browse audio
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4">
              {[
                { k: '12k+', v: 'Happy homes' },
                { k: '4.9★', v: 'Avg. rating' },
                { k: '30-day', v: 'Easy returns' },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl border border-ink-100 bg-white/80 p-4 shadow-soft backdrop-blur">
                  <dt className="font-display text-xl font-bold text-ink-950">
                    {s.k}
                  </dt>
                  <dd className="text-xs text-ink-500">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hero collage */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="grid grid-cols-6 grid-rows-6 gap-3">
              <div className="col-span-4 row-span-4 overflow-hidden rounded-3xl bg-gradient-to-br from-ink-100 to-ink-200 shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=70"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-2 row-span-2 overflow-hidden rounded-2xl bg-gradient-to-br from-ink-100 to-ink-200 shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=70"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-2 row-span-2 overflow-hidden rounded-2xl bg-gradient-to-br from-ink-100 to-ink-200 shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=70"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-3 row-span-2 overflow-hidden rounded-2xl bg-gradient-to-br from-ink-100 to-ink-200 shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=70"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-3 row-span-2 overflow-hidden rounded-2xl bg-gradient-to-br from-ink-100 to-ink-200 shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=70"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rotate-[-6deg] rounded-2xl border border-ink-100 bg-white p-3 shadow-soft sm:block">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-ink-900 text-white">
                  <Tag className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    Drop highlight
                  </p>
                  <p className="text-sm font-semibold">Aurora Headphones</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-y border-ink-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { Icon: Truck, t: 'Free shipping', d: 'On orders over $75, anywhere in the US.' },
            { Icon: Shield, t: '2-year warranty', d: 'Every product, no fine print.' },
            { Icon: RotateCcw, t: '30-day returns', d: 'Try it at home, risk-free.' },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100 text-ink-700">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-ink-900">{t}</p>
                <p className="mt-1 text-sm text-ink-500">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-500">
              Browse by category
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
              Find something you’ll like.
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden items-center gap-1 text-sm font-semibold text-ink-700 hover:text-ink-900 sm:inline-flex"
          >
            All products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories
            .filter((c) => c.slug !== 'all')
            .map((c) => {
              const Icon = categoryArt[c.slug] ?? Tag
              return (
                <Link
                  key={c.slug}
                  to={`/shop/${c.slug}`}
                  className="group flex items-center gap-3 rounded-2xl border border-ink-100 bg-white px-3 py-3 shadow-soft transition hover:-translate-y-0.5 hover:border-ink-200 hover:bg-ink-50"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-900 text-white transition group-hover:bg-ink-700">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold">{c.label}</span>
                </Link>
              )
            })}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-500">
              Featured
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
              Our current favorites.
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden items-center gap-1 text-sm font-semibold text-ink-700 hover:text-ink-900 sm:inline-flex"
          >
            Shop all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Story / spotlight */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-500">
              The Lumen promise
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
              We test everything. You keep what works.
            </h3>
            <p className="mt-4 text-ink-600">
              Every product in the catalog goes through a 30-day in-house test.
              If it breaks, gets boring, or otherwise disappoints, we pull it
              from the shop. That’s why the catalog stays small.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/shop" className="btn-primary">
                Browse the shop
              </Link>
              <Link to="/shop/audio" className="btn-secondary">
                Popular: audio
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {story.map((p) => (
              <Link
                key={p.id}
                to={`/product/${p.id}`}
                className="group relative overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft transition hover:-translate-y-0.5"
              >
                <div className={`aspect-square bg-gradient-to-br ${p.accent}`}>
                  <img
                    src={p.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="line-clamp-1 text-xs font-semibold">
                    {p.title}
                  </p>
                  <p className="text-[11px] text-ink-500">
                    {formatCategoryLabel(p.category)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
