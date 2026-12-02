import { Plus } from 'lucide-react'
import { useState } from 'react'
import { categories, formatPrice } from '../data'
import { sortProducts } from '../sortProducts'
import ProductImage from './ProductImage'
import Reveal from './Reveal'
import SortMenu from './SortMenu'

export default function ProductGrid({ items, onAdd }) {
  const [sort, setSort] = useState('featured')

  return (
    <div className="mt-8 text-ink">
      {items.length > 1 && <SortMenu value={sort} onChange={setSort} />}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {sortProducts(items, sort).map((product, index) => (
        <Reveal key={product.id} delay={(index % 4) * 0.07}>
          <article className="group flex h-full flex-col rounded-[1.75rem] bg-white p-3 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/10">
            <div className="overflow-hidden rounded-[1.25rem] bg-white">
              <ProductImage product={product} className="aspect-square w-full p-3 transition duration-700 group-hover:scale-105" />
            </div>
            {product.caption && <p className="px-2 pt-2 text-xs text-ink/45">{product.caption}</p>}
            <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
              <p className="text-xs font-bold tracking-wider text-ink/40 uppercase">
                {categories.find((category) => category.slug === product.category).name}
              </p>
              <h3 className="mt-1.5 text-lg font-semibold">{product.name}</h3>
              {product.tagline && <p className="mt-1 text-sm text-ink/55">{product.tagline}</p>}
              <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                <p className="font-display text-lg font-bold">{formatPrice(product.price)}</p>
                <button onClick={() => onAdd(product.id)} aria-label={`Add ${product.name} to cart`} className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:bg-neutral-700 active:scale-90">
                  <Plus className="size-5" />
                </button>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
      </div>
    </div>
  )
}
