import { motion } from 'motion/react'
import { useRemembered } from '../useRemembered'
import ProductGrid from './ProductGrid'

// Buttons that switch between groups of products, showing one group at a time.
export default function ProductTabs({ tabs, onAdd }) {
  const [selected, setSelected] = useRemembered('tab', tabs[0].label)
  const { label, items } = tabs.find((tab) => tab.label === selected) ?? tabs[0]

  return (
    <section className="py-8 sm:py-10">
      <div className="wrap">
        {/* One swipeable row on phones; wrapped and centred on wider screens. */}
        <motion.div layoutScroll role="group" aria-label="Choose a category" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 scrollbar-none sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {tabs.map((tab) => (
            <button key={tab.label} onClick={() => setSelected(tab.label)} aria-pressed={tab.label === label} className={`relative shrink-0 rounded-full bg-white px-5 py-3 text-sm font-bold transition active:scale-95 sm:px-6 ${tab.label === label ? 'text-white' : 'text-ink/60 hover:text-ink'}`}>
              {/* The black pill slides to the chosen button. */}
              {tab.label === label && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className="relative">{tab.label}</span>
            </button>
          ))}
        </motion.div>
        <ProductGrid items={items} onAdd={onAdd} />
      </div>
    </section>
  )
}
