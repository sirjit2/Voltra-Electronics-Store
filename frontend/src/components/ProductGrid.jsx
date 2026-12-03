import { Plus } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { categories, formatPrice } from '../data'
import { sortProducts } from '../sortProducts'
import { hasChoices, hasPriceRange, quickKey } from '../variants'
import ProductImage from './ProductImage'
import Reveal from './Reveal'
import SortMenu from './SortMenu'
import Swipe from './Swipe'
import { useRemembered } from '../useRemembered'

export default function ProductGrid({ items, onAdd, swipe = false }) {
  const [sort, setSort] = useRemembered('sort', 'featured')
  const navigate = useNavigate()

  // Two per row on phones leaves little room, so the cards get tighter there.
  const Layout = swipe ? Swipe : 'div'
  const layout = swipe ? 'sm:grid-cols-2 lg:grid-cols-4' : 'grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4'
  const small = !swipe

  return (
    <div className="mt-6 text-ink sm:mt-8">
      {items.length > 1 && <SortMenu value={sort} onChange={setSort} />}
      <Layout className={layout}>
      {sortProducts(items, sort).map((product, index) => (
        <Reveal key={product.id} className="min-w-0" delay={(index % 4) * 0.07}>
          <article className="group relative flex h-full flex-col rounded-3xl bg-white p-2 transition duration-300 active:scale-[0.98] sm:rounded-[1.75rem] sm:p-3 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/10">
            <div className="overflow-hidden rounded-[1.25rem] bg-white">
              <ProductImage product={product} className="aspect-square w-full p-2 sm:p-3 transition duration-700 group-hover:scale-105" />
            </div>
            {product.caption && <p className="px-1 pt-2 text-[0.65rem] sm:px-2 sm:text-xs text-ink/45">{product.caption}</p>}
            <div className="flex flex-1 flex-col px-1 pt-3 pb-1 sm:px-2 sm:pt-4 sm:pb-2">
              <p className={`text-xs font-bold tracking-wider text-ink/40 uppercase ${small ? 'max-sm:hidden' : ''}`}>
                {categories.find((category) => category.slug === product.category).name}
              </p>
              <h3 className={`font-semibold break-words sm:mt-1.5 sm:text-lg ${small ? 'text-sm leading-snug' : 'mt-1.5 text-lg'}`}>
                {/* The link covers the whole card; the + button sits above it. */}
                <Link to={`/product/${product.id}`} className="after:absolute after:inset-0 after:rounded-3xl sm:after:rounded-[1.75rem]">{product.name}</Link>
              </h3>
              {product.tagline && <p className={`mt-1 text-xs text-ink/55 sm:text-sm ${small ? 'max-sm:line-clamp-2' : ''}`}>{product.tagline}</p>}
              <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-3 sm:gap-3 sm:pt-5">
                <p className={`font-display font-bold sm:text-lg ${small ? 'text-sm' : 'text-lg'}`}>
                  {hasPriceRange(product) && <span className="block font-sans text-xs font-semibold text-ink/45">From</span>}
                  {formatPrice(product.price)}
                </p>
                <button onClick={() => (hasChoices(product) ? navigate(`/product/${product.id}`) : onAdd(quickKey(product)))} aria-label={hasChoices(product) ? `Choose options for ${product.name}` : `Add ${product.name} to cart`} className="relative z-10 ml-auto grid size-9 sm:size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:bg-neutral-700 active:scale-90">
                  <Plus className="size-5" />
                </button>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
      </Layout>
    </div>
  )
}
