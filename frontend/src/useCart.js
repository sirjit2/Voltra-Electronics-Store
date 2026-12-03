import { useEffect, useState } from 'react'
import { products } from './catalog'
import { cartItem } from './variants'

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

  const change = (key, delta) =>
    setQuantities((current) => {
      const next = { ...current, [key]: (current[key] ?? 0) + delta }
      if (next[key] <= 0) delete next[key]
      return next
    })

  const lines = Object.entries(quantities).flatMap(([key, quantity]) => {
    const item = cartItem(products, key)
    return item ? [{ ...item, quantity }] : []
  })

  return {
    lines,
    change,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: lines.reduce((sum, line) => sum + line.quantity * line.price, 0),
  }
}
