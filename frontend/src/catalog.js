import { isApple } from './data'

// The products, loaded from the backend before the pages are shown.
export let products = []
export let popularProducts = []

export async function loadCatalog() {
  const response = await fetch('/api/products')
  if (!response.ok) throw new Error(`The server answered ${response.status}`)
  const list = await response.json()
  if (!Array.isArray(list)) throw new Error('Unexpected answer from the server')

  products = list
  popularProducts = list.filter((product) => product.popular && !isApple(product))
}
