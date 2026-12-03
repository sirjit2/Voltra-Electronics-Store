import { categories } from './data'

// Lower case without spaces or punctuation, so "wh1000" finds "WH-1000XM6".
const squash = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '')

// Every typed word must appear in the name, category or details.
// Products whose name matches come first.
export function searchProducts(items, query) {
  const words = query.split(/\s+/).map(squash).filter(Boolean)
  if (words.length === 0) return []

  const inName = []
  const elsewhere = []
  for (const product of items) {
    const category = categories.find((entry) => entry.slug === product.category)?.name ?? ''
    const name = squash(product.name)
    // Versions and colours count too, so "17 pro 1tb" or "flip red" find the model.
    const versions = (product.variants ?? []).flatMap((v) => [v.tagline, ...Object.values(v.options), ...v.colors.map((c) => c.name)])
    const everything = [product.name, category, product.tagline ?? '', ...versions].map((text) => squash(text ?? '')).join(' ')
    if (words.every((word) => name.includes(word))) inName.push(product)
    else if (words.every((word) => everything.includes(word))) elsewhere.push(product)
  }
  return [...inName, ...elsewhere]
}
