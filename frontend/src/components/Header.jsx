import { Menu, Search, ShoppingBag, X, Zap } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { store } from '../data'
import SearchPanel from './SearchPanel'

const links = [
  ['Laptops', '/laptops'],
  ['Apple', '/apple'],
  ['Audio', '/audio'],
  ['Accessories', '/accessories'],
  ['Console', '/console'],
  ['Contact', { hash: '#contact' }], // the footer is on every page
]

// True while the visitor is scrolling down, away from the top of the page.
function useScrollingDown() {
  const [down, setDown] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    // Reacts to the very first pixel of movement.
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0)
      if (y === last) return
      setDown(y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return down
}

export default function Header({ count, onCart, onAdd }) {
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const searchButton = useRef(null)
  const closeSearch = () => setSearching(false)

  // While searching, the page behind stays still and Escape closes the panel.
  useEffect(() => {
    if (!searching) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setSearching(false)
      searchButton.current.focus()
    }
    // Blocks wheel and touch scrolling. Hiding the scrollbar instead would shift the page sideways.
    const holdPage = (event) => {
      const panel = event.target.closest?.('[data-search-scroll]')
      if (!panel || panel.scrollHeight <= panel.clientHeight) event.preventDefault()
    }
    const options = { passive: false }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('wheel', holdPage, options)
    document.addEventListener('touchmove', holdPage, options)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('wheel', holdPage, options)
      document.removeEventListener('touchmove', holdPage, options)
    }
  }, [searching])
  const scrollingDown = useScrollingDown()
  const hidden = scrollingDown && !open && !searching

  return (
    <>
    {/* Blurs the page behind the open search; clicking it closes the search. */}
    <AnimatePresence>
      {searching && (
        <motion.div
          aria-hidden
          onClick={closeSearch}
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
        />
      )}
    </AnimatePresence>
    {/* Slides away on the way down and back on the way up. Keyboard focus also brings it back. */}
    <header className={`fixed inset-x-0 top-0 z-40 pt-3 transition-transform duration-700 ease-out has-focus-visible:translate-y-0 sm:pt-5 ${hidden ? '-translate-y-full' : 'translate-y-0'}`}>
      <div className="wrap">
        <div className={`overflow-hidden rounded-3xl border border-white/10 backdrop-blur-xl transition-colors duration-300 ${searching ? 'bg-ink' : 'bg-ink/95'}`}>
          <div
            className="flex h-16 items-center justify-between pr-3 pl-5"
            // Following any link in the bar also closes the search.
            onClick={(event) => event.target.closest('a') && closeSearch()}
          >
            <Link to="/" className="flex h-8 items-center gap-2.5 font-display text-lg font-bold">
              <span className="grid size-8 place-items-center rounded-xl bg-volt text-ink">
                <Zap className="size-4 fill-current" />
              </span>
              {store.name}
            </Link>

            <nav className="hidden gap-1 lg:flex">
              {links.map(([label, href]) => (
                <NavLink key={label} to={href} className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white${isActive && typeof href === 'string' ? ' bg-white/15 text-white!' : ''}`}>
                  {label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                ref={searchButton}
                onClick={() => {
                  setOpen(false)
                  setSearching(!searching)
                }}
                aria-label={searching ? 'Close search' : 'Search products'}
                aria-expanded={searching}
                className={`grid size-10 place-items-center rounded-full border border-white/15 transition hover:bg-white hover:text-ink ${searching ? 'bg-white text-ink' : ''}`}
              >
                {searching ? <X className="size-4" /> : <Search className="size-4" />}
              </button>
              <button
                onClick={() => {
                  closeSearch()
                  onCart()
                }} aria-label={`Open cart, ${count} items`} className="flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink transition hover:bg-neutral-200">
                <ShoppingBag className="size-4" />
                <span className="hidden sm:inline">Cart</span>
                <span className="grid min-w-5 place-items-center rounded-full bg-ink px-1 text-xs leading-5 text-white">{count}</span>
              </button>
              <button onClick={() => {
                closeSearch()
                setOpen(!open)
              }} aria-label="Toggle menu" aria-expanded={open} className="grid size-10 place-items-center rounded-full border border-white/15 lg:hidden">
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {searching && <SearchPanel key="search" onClose={closeSearch} onAdd={onAdd} />}
          </AnimatePresence>

          <AnimatePresence>
            {open && (
              <motion.nav
                className="overflow-hidden lg:hidden"
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                exit={{ height: 0 }}
                transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              >
                <div className="grid max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-white/10 p-3">
                  {links.map(([label, href], index) => (
                    <motion.div key={label} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + index * 0.04 }}>
                      <Link to={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-semibold hover:bg-white/10">
                        {label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
    </>
  )
}
