import { useState } from 'react'
import { useLocation } from 'react-router'

const memory = new Map()

// Like useState, but the value is still there after going to another page and back.
export function useRemembered(name, initial) {
  const key = `${useLocation().pathname} ${name}`
  const [value, setValue] = useState(() => memory.get(key) ?? initial)
  const change = (next) => {
    memory.set(key, next)
    setValue(next)
  }
  return [value, change]
}
