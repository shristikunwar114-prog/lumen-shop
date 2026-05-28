import { Link } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-3xl place-items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="font-display text-7xl font-bold tracking-tight text-ink-900">
          404
        </p>
        <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
          We looked everywhere.
        </h1>
        <p className="mt-2 text-ink-500">
          That page didn’t make the catalog. Try the shop or head home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <Link to="/shop" className="btn-primary">
            <Search className="h-4 w-4" /> Browse the shop
          </Link>
        </div>
      </div>
    </div>
  )
}
