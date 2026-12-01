import { Plus } from 'lucide-react'
import { formatPrice, products } from '../data'
import Reveal from './Reveal'

const filters = ['All', 'Audio', 'Computing', 'Wearables', 'Gaming']

export default function Products({ filter, onFilter, onAdd }) {
  const visible = filter === 'All' ? products : products.filter((product) => product.category === filter)

  return (
    <section id="products" className="rounded-[2.5rem] bg-paper py-24 text-ink sm:py-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.2em] text-violet-700 uppercase">The lineup</p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-semibold sm:text-6xl">
              Popular <span className="text-ink/35">picks.</span>
            </h2>
          </Reveal>
          <div className="flex shrink-0 flex-wrap gap-2">
            {filters.map((item) => (
              <button key={item} onClick={() => onFilter(item)} aria-pressed={filter === item} className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${filter === item ? 'bg-ink text-white' : 'bg-white text-ink/60 hover:text-ink'}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 0.07}>
              <article className="group flex h-full flex-col rounded-[1.75rem] bg-white p-3 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/10">
                <div className="relative overflow-hidden rounded-[1.25rem] bg-neutral-100">
                  <img src={product.image} alt={product.name} loading="lazy" className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110" />
                  {product.oldPrice && (
                    <span className="absolute top-3 left-3 rounded-full bg-volt px-3 py-1 text-xs font-bold">
                      Save {formatPrice(product.oldPrice - product.price)}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                  <p className="text-xs font-bold tracking-wider text-ink/40 uppercase">{product.category}</p>
                  <h3 className="mt-1.5 text-lg font-semibold">{product.name}</h3>
                  <p className="mt-1 text-sm text-ink/55">{product.tagline}</p>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <div>
                      {product.oldPrice && <s className="block text-xs text-ink/40">{formatPrice(product.oldPrice)}</s>}
                      <p className="font-display text-lg font-bold">{formatPrice(product.price)}</p>
                    </div>
                    <button onClick={() => onAdd(product.id)} aria-label={`Add ${product.name} to cart`} className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:bg-volt hover:text-ink active:scale-90">
                      <Plus className="size-5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
