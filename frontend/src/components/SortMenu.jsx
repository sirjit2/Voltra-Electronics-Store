import { Check, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { sortOptions } from '../sortProducts'

// A "Sort by" dropdown. The focus outline appears only for keyboard users.
export default function SortMenu({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const trigger = useRef(null)
  const current = sortOptions.find((option) => option.value === value)

  // Close when clicking anywhere else.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event) => {
      if (!root.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const choose = (next) => {
    onChange(next)
    setOpen(false)
    trigger.current.focus()
  }

  return (
    // Sits above the product cards so the open list is never covered.
    <div
      ref={root}
      className="relative z-20 mb-5 flex justify-end"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          trigger.current.focus()
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full bg-white py-3 pr-4 pl-5 text-sm font-bold text-ink transition hover:shadow-md"
      >
        <span className="font-semibold text-ink/50">Sort by</span>
        {current.label}
        <ChevronDown aria-hidden className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute top-full right-0 mt-2 w-64 rounded-3xl bg-white p-2 shadow-2xl shadow-black/15"
          >
            {sortOptions.map((option) => {
              const selected = option.value === value
              return (
                <li key={option.value}>
                  <button
                    type="button"
                    onClick={() => choose(option.value)}
                    aria-pressed={selected}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${selected ? 'bg-ink text-white' : 'text-ink/70 hover:bg-neutral-100 hover:text-ink'}`}
                  >
                    {option.label}
                    {selected && <Check aria-hidden className="size-4" />}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
