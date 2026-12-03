import { Minus, Plus, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { formatPrice, store } from '../data'
import ProductImage from './ProductImage'

export default function CartDrawer({ open, onClose, cart }) {
  const ref = useRef(null)

  // A native modal dialog gives focus trapping and Escape-to-close.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const order = cart.lines.map((line) => `${line.quantity} x ${line.name}${line.detail ? ` (${line.detail})` : ''}`).join('\n')
  const mail = `mailto:${store.email}?subject=${encodeURIComponent('New order')}&body=${encodeURIComponent(`${order}\n\nTotal: ${formatPrice(cart.total)}\n\nName:\nPhone:\nDelivery address:`)}`

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      aria-label="Shopping cart"
      className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-paper text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-black/10 p-5">
          <h2 className="text-xl font-semibold">Your cart ({cart.count})</h2>
          <button onClick={onClose} aria-label="Close cart" className="grid size-10 place-items-center rounded-full bg-white"><X className="size-5" /></button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {cart.lines.length === 0 && <p className="py-20 text-center text-ink/50">Your cart is empty.</p>}
          {cart.lines.map(({ key, name, detail, price, image, quantity }) => {
            const label = [name, detail].filter(Boolean).join(', ')
            return (
              <div key={key} className="flex gap-4 rounded-2xl bg-white p-3">
                <ProductImage product={{ name, image }} compact className="size-20 shrink-0 rounded-xl border border-black/5 bg-white p-1" />
                <div className="flex flex-1 flex-col justify-between gap-2">
                  <div>
                    <p className="font-bold">{name}</p>
                    {detail && <p className="text-xs text-ink/55">{detail}</p>}
                    <p className="text-sm text-ink/55">{formatPrice(price)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => cart.change(key, -1)} aria-label={`Remove one ${label}`} className="grid size-7 place-items-center rounded-full bg-neutral-100"><Minus className="size-3.5" /></button>
                    <span className="text-sm font-bold">{quantity}</span>
                    <button onClick={() => cart.change(key, 1)} aria-label={`Add one ${label}`} className="grid size-7 place-items-center rounded-full bg-neutral-100"><Plus className="size-3.5" /></button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {cart.lines.length > 0 && (
          <div className="border-t border-black/10 p-5">
            <div className="flex justify-between font-display text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(cart.total)}</span>
            </div>
            <a href={mail} className="mt-4 block rounded-full bg-ink py-4 text-center font-bold text-white transition hover:bg-neutral-700">Order by email</a>
          </div>
        )}
      </div>
    </dialog>
  )
}
