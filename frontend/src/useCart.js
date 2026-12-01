import { useEffect, useState } from 'react'
import { products } from './catalog'

const KEY = 'voltra-cart'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    if (!saved || typeof saved !== 'object') return {}
    return Object.fromEntries(
      Object.entries(saved).filter(([, qty]) => Number.isInteger(qty) && qty > 0),
    )
  } catch {
    return {}
  }
}

export function useCart() {
  const [quantities, setQuantities] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(quantities))
    } catch {
      // Storage can be unavailable (private mode); the cart still works for this visit.
    }
  }, [quantities])

  const change = (id, delta) =>
    setQuantities((current) => {
      const next = { ...current, [id]: (current[id] ?? 0) + delta }
      if (next[id] <= 0) delete next[id]
      return next
    })

  const lines = products
    .filter((product) => quantities[product.id])
    .map((product) => ({ product, quantity: quantities[product.id] }))

  return {
    lines,
    change,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0),
  }
}
