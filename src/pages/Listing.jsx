import { ArrowLeft } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import ProductGrid from '../components/ProductGrid'
import { categories, popularProducts, priceNote, products } from '../data'

// One page for every category, plus /popular.
export default function Listing({ onAdd }) {
  const { slug } = useParams()
  const category = categories.find((entry) => entry.slug === slug)
  if (!category && slug !== 'popular') return <Navigate to="/" replace />

  const title = category ? category.name : 'Popular picks'
  const items = category ? products.filter((product) => product.category === slug) : popularProducts

  return (
    <div className="pt-32 sm:pt-40">
      <div className="wrap pb-10">
        <Link to="/#categories" className="inline-flex items-center gap-2 text-sm font-bold text-white/60 hover:text-volt">
          <ArrowLeft className="size-4" /> All categories
        </Link>
        <h1 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl">{title}</h1>
        <p className="mt-4 text-white/60">
          {category ? category.blurb : 'Our selected favourites'} · {items.length} products
        </p>
        <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-2">
          {[{ slug: 'popular', name: 'Popular' }, ...categories].map((entry) => (
            <Link key={entry.slug} to={`/${entry.slug}`} aria-current={entry.slug === slug ? 'page' : undefined} className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${entry.slug === slug ? 'bg-volt text-ink' : 'border border-white/15 text-white/70 hover:text-white'}`}>
              {entry.name}
            </Link>
          ))}
        </nav>
      </div>

      <section className="mb-24 rounded-[2.5rem] bg-paper pt-4 pb-16 text-ink">
        <div className="wrap">
          <ProductGrid key={slug} items={items} onAdd={onAdd} />
          <p className="mt-10 text-center text-xs text-ink/50">{priceNote}</p>
        </div>
      </section>
    </div>
  )
}
