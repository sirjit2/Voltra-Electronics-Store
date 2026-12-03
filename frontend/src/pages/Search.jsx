import { Search as SearchIcon } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { products } from '../catalog'
import ProductGrid from '../components/ProductGrid'
import { priceNote } from '../data'
import { searchProducts } from '../searchProducts'

export default function Search({ onAdd }) {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const results = searchProducts(products, query)

  return (
    <div className="min-h-screen bg-neutral-100 pt-32 pb-14 text-ink sm:pt-40">
      <div className="wrap">
        <h1 className="text-center text-4xl font-semibold sm:text-6xl">Search</h1>

        <div role="search" className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-full bg-white px-6 py-4 shadow-sm">
          <SearchIcon aria-hidden className="size-5 shrink-0 text-ink/40" />
          <input
            type="text"
            value={query}
            // "replace" keeps one history entry instead of one per letter.
            onChange={(event) => setParams(event.target.value ? { q: event.target.value } : {}, { replace: true })}
            placeholder="Search products"
            aria-label="Search products"
            className="w-full bg-transparent font-semibold outline-none! placeholder:font-normal placeholder:text-ink/40"
          />
        </div>

        <p role="status" className="mt-6 text-center text-sm text-ink/55">
          {!query.trim() && 'Type a product name, brand or category.'}
          {query.trim() && (results.length === 0 ? `No products match “${query.trim()}”.` : `${results.length} ${results.length === 1 ? 'product' : 'products'} found`)}
        </p>

        {results.length > 0 && (
          <>
            <ProductGrid items={results} onAdd={onAdd} />
            <p className="mt-10 text-center text-xs text-ink/50">{priceNote}</p>
          </>
        )}
      </div>
    </div>
  )
}
