import ProductGrid from './ProductGrid'

// A titled group of products.
export default function ProductSection({ title, items, onAdd }) {
  return (
    <section className="py-14">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
          <p className="text-sm font-bold text-ink/50">{items.length} products</p>
        </div>
        <ProductGrid items={items} onAdd={onAdd} />
      </div>
    </section>
  )
}
