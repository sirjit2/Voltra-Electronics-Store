import { ArrowRight, Plus, Search } from 'lucide-react'
import { motion } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { products } from '../catalog'
import { formatPrice } from '../data'
import { searchProducts } from '../searchProducts'
import { hasChoices, hasPriceRange, quickKey } from '../variants'
import ProductImage from './ProductImage'

const preview = 5

const quickLinks = [
  ['Laptops', '/laptops'],
  ['Apple', '/apple'],
  ['Audio', '/audio'],
  ['Accessories', '/accessories'],
  ['Console', '/console'],
  ['Popular picks', '/popular'],
]

// One soft curve for everything: a quick start and a long, gentle stop.
const glide = [0.32, 0.72, 0, 1]

// Rows drift down into place one after another.
const row = (index) => ({
  initial: { opacity: 0, y: -10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: glide, delay: 0.1 + index * 0.04 },
})

// The height of an element, kept up to date as its content changes.
function useHeight() {
  const ref = useRef(null)
  const [height, setHeight] = useState(0)

  useLayoutEffect(() => {
    const element = ref.current
    const observer = new ResizeObserver(() => setHeight(element.offsetHeight))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [ref, height]
}

// The search area that unfolds out of the bottom of the nav bar.
export default function SearchPanel({ onClose, onAdd }) {
  const navigate = useNavigate()
  const [content, height] = useHeight()
  const [query, setQuery] = useState('')
  const results = searchProducts(products, query)
  const typed = query.trim()
  const allResults = `/search?q=${encodeURIComponent(typed)}`

  const submit = (event) => {
    event.preventDefault()
    if (!typed) return
    navigate(allResults)
    onClose()
  }

  return (
    <motion.div
      data-search-scroll
      // No visible scrollbar. The panel can still be scrolled on very short screens.
      className="max-h-[calc(100dvh-7rem)] overflow-x-hidden overflow-y-auto overscroll-contain scrollbar-none"
      initial={{ height: 0 }}
      animate={{ height }}
      exit={{ height: 0, transition: { duration: 0.35, ease: glide } }}
      transition={{ duration: 0.5, ease: glide }}
    >
      <motion.div ref={content} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
        <div className="mx-auto w-full max-w-3xl border-t border-white/10 px-5 pt-6 pb-7">
          <motion.form {...row(0)} onSubmit={submit} role="search" className="flex items-center gap-4">
            <Search aria-hidden className="size-6 shrink-0 text-white/45" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Voltra"
              aria-label="Search products"
              autoComplete="off"
              className="w-full bg-transparent font-display text-2xl font-semibold text-white outline-none! placeholder:text-white/35"
            />
          </motion.form>

          {!typed && (
            <div className="mt-7">
              <motion.p {...row(1)} className="text-xs font-semibold text-white/45">Quick links</motion.p>
              <ul className="mt-2">
                {quickLinks.map(([label, to], index) => (
                  <motion.li key={to} {...row(index + 2)}>
                    <Link to={to} onClick={onClose} className="group flex items-center gap-3 py-2 text-sm font-semibold text-white/70 transition-colors hover:text-white">
                      <ArrowRight aria-hidden className="size-4 text-white/35 transition duration-300 group-hover:translate-x-1 group-hover:text-white" />
                      {label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          )}

          {typed && (
            <div className="mt-6">
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="status" className="text-xs font-semibold text-white/45">
                {results.length === 0 ? `No products match “${typed}”.` : 'Products'}
              </motion.p>
              <ul className="mt-2">
                {results.slice(0, preview).map((product, index) => (
                  <motion.li key={product.id} {...row(index)} className="group flex items-center gap-3">
                    <Link to={`/product/${product.id}`} onClick={onClose} className="flex min-w-0 flex-1 items-center gap-4 py-1.5">
                      <span className="shrink-0 rounded-xl bg-white p-1">
                        <ProductImage product={product} compact className="size-11" />
                      </span>
                      <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">
                        <span className="block truncate text-sm font-bold">{product.name}</span>
                        <span className="block text-sm text-white/55">{hasPriceRange(product) && 'From '}{formatPrice(product.price)}</span>
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        if (hasChoices(product)) navigate(`/product/${product.id}`)
                        else onAdd(quickKey(product))
                      }}
                      aria-label={hasChoices(product) ? `Choose options for ${product.name}` : `Add ${product.name} to cart`}
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 transition duration-300 hover:bg-white hover:text-ink active:scale-90"
                    >
                      <Plus className="size-4" />
                    </button>
                  </motion.li>
                ))}
              </ul>
              {results.length > preview && (
                <motion.div {...row(preview)}>
                  <Link to={allResults} onClick={onClose} className="group mt-4 inline-flex items-center gap-2 text-sm font-bold">
                    See all {results.length} results
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
