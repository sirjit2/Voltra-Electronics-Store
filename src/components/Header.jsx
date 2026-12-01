import { Menu, ShoppingBag, X, Zap } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { store } from '../data'

const links = [
  ['Categories', '/#categories'],
  ['Products', '/popular'],
  ['Spotlight', '/#spotlight'],
  ['Contact', { hash: '#contact' }], // the footer is on every page
]

export default function Header({ count, onCart }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-3 sm:pt-5">
      <div className="wrap">
        <div className="rounded-3xl border border-white/10 bg-ink/70 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between pr-3 pl-5">
            <Link to="/" className="flex items-center gap-2.5 font-display text-lg font-bold">
              <span className="grid size-8 place-items-center rounded-xl bg-volt text-ink">
                <Zap className="size-4 fill-current" />
              </span>
              {store.name}
            </Link>

            <nav className="hidden gap-1 md:flex">
              {links.map(([label, href]) => (
                <Link key={label} to={href} className="rounded-full px-4 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white">
                  {label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button onClick={onCart} aria-label={`Open cart, ${count} items`} className="flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink transition hover:bg-volt">
                <ShoppingBag className="size-4" />
                <span className="hidden sm:inline">Cart</span>
                <span className="grid min-w-5 place-items-center rounded-full bg-ink px-1 text-xs leading-5 text-white">{count}</span>
              </button>
              <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="grid size-10 place-items-center rounded-full border border-white/15 md:hidden">
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>

          {open && (
            <nav className="grid border-t border-white/10 p-3 md:hidden">
              {links.map(([label, href]) => (
                <Link key={label} to={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold hover:bg-white/10">
                  {label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
