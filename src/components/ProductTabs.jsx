import { useState } from 'react'
import ProductGrid from './ProductGrid'

// Buttons that switch between groups of products, showing one group at a time.
export default function ProductTabs({ tabs, onAdd }) {
  const [selected, setSelected] = useState(tabs[0].label)
  const { label, items } = tabs.find((tab) => tab.label === selected) ?? tabs[0]

  return (
    <section className="py-10">
      <div className="wrap">
        <div role="group" aria-label="Choose a category" className="flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => (
            <button key={tab.label} onClick={() => setSelected(tab.label)} aria-pressed={tab.label === label} className={`rounded-full px-6 py-3 text-sm font-bold transition ${tab.label === label ? 'bg-ink text-white' : 'bg-white text-ink/60 hover:text-ink'}`}>
              {tab.label}
            </button>
          ))}
        </div>
        <ProductGrid key={label} items={items} onAdd={onAdd} />
      </div>
    </section>
  )
}
