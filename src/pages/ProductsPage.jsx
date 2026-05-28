import { useMemo, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { categories, getProductsByCategory } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { formatCategoryLabel } from '../lib/format.js'

const sorts = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: low to high' },
  { key: 'price-desc', label: 'Price: high to low' },
  { key: 'rating', label: 'Top rated' },
]

export default function ProductsPage() {
  const { category } = useParams()
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(2000)
  const [onSaleOnly, setOnSaleOnly] = useState(false)

  const slug = category ?? 'all'
  const term = (params.get('q') ?? '').toLowerCase().trim()

  const items = useMemo(() => {
    const base = getProductsByCategory(slug)
    const filtered = base.filter((p) => {
      if (term && !`${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(term)) {
        return false
      }
      if (onSaleOnly && !(p.oldPrice && p.oldPrice > p.price)) return false
      if (p.price > maxPrice) return false
      return true
    })
    const sorted = [...filtered]
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      default:
        // leave natural order
        break
    }
    return sorted
  }, [slug, term, maxPrice, onSaleOnly, sort])

  const activeCategory = categories.find((c) => c.slug === slug) ?? categories[0]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="text-xs text-ink-500">
        <Link to="/" className="hover:text-ink-800">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-ink-800">Shop</Link>
        {slug !== 'all' && (
          <>
            <span className="mx-2">/</span>
            <span className="text-ink-700">{formatCategoryLabel(slug)}</span>
          </>
        )}
      </nav>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
            {activeCategory.label}
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {items.length} {items.length === 1 ? 'product' : 'products'}
            {term && (
              <>
                {' '}for “<span className="font-medium text-ink-700">{term}</span>”
              </>
            )}
          </p>
        </div>
      </div>

      {/* Category tabs */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((c) => {
          const isActive = c.slug === slug
          return (
            <Link
              key={c.slug}
              to={c.slug === 'all' ? '/shop' : `/shop/${c.slug}`}
              className={`chip whitespace-nowrap transition ${
                isActive ? 'chip-active' : 'hover:border-ink-300'
              }`}
            >
              {c.label}
            </Link>
          )
        })}
      </div>

      {/* Filters bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-3 shadow-soft">
        <div className="flex items-center gap-2 text-sm text-ink-600">
          <SlidersHorizontal className="h-4 w-4 text-ink-500" />
          <span>Filter</span>
          <label className="ml-2 inline-flex items-center gap-2 rounded-full border border-ink-200 px-3 py-1 text-xs">
            <input
              type="checkbox"
              checked={onSaleOnly}
              onChange={(e) => setOnSaleOnly(e.target.checked)}
              className="h-3.5 w-3.5 accent-ink-900"
            />
            On sale
          </label>
          <label className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-3 py-1 text-xs">
            <span>≤</span>
            <input
              type="number"
              min="10"
              max="5000"
              step="10"
              value={maxPrice}
              onChange={(e) => {
                const v = Number(e.target.value)
                setMaxPrice(Number.isFinite(v) && v >= 10 ? Math.min(v, 2000) : 2000)
              }}
              className="w-20 bg-transparent text-xs outline-none"
            />
          </label>
        </div>
        <div className="flex items-center gap-2 text-sm">
          {term && (
            <button
              onClick={() => setParams({})}
              className="inline-flex items-center gap-1 rounded-full bg-ink-900 px-3 py-1.5 text-xs font-medium text-white"
            >
              <X className="h-3.5 w-3.5" /> Clear search
            </button>
          )}
          <label className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-xs">
            <span className="text-ink-500">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent text-sm font-medium text-ink-800 outline-none"
            >
              {sorts.map((s) => (
                <option key={s.key} value={s.key}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Grid */}
      <div className="mt-6">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-200 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold text-ink-900">
              No products match those filters.
            </p>
            <p className="mt-1 text-sm text-ink-500">
              Try clearing the search or relaxing the price.
            </p>
            <button
              onClick={() => {
                setOnSaleOnly(false)
                setMaxPrice(2000)
                setParams({})
              }}
              className="btn-secondary mt-4"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
