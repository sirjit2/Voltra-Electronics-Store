// A product is one model. Its variants are the versions of it (storage, size, ...),
// each with its own price and colours.

const versions = (product) => product.variants ?? []

// The version whose price the card shows.
export const startingVariant = (product) => versions(product).find((variant) => variant.price === product.price) ?? versions(product)[0]

export const hasChoices = (product) => versions(product).length > 1 || versions(product).some((variant) => variant.colors.length > 1)

export const hasPriceRange = (product) => versions(product).some((variant) => variant.price !== product.price)

// The option names and the values each one can take, e.g. Storage: 256GB, 1TB.
export function optionGroups(product) {
  const groups = new Map()
  for (const { options } of versions(product)) {
    for (const [name, value] of Object.entries(options)) {
      if (!groups.has(name)) groups.set(name, new Set())
      groups.get(name).add(value)
    }
  }
  return [...groups].map(([name, values]) => ({ name, values: [...values] }))
}

// The version with the chosen value that keeps the most of the other current choices.
export function switchVariant(product, current, name, value) {
  const kept = (variant) => Object.entries(current.options).filter(([key, v]) => key !== name && variant.options[key] === v).length
  return versions(product)
    .filter((variant) => variant.options[name] === value)
    .sort((a, b) => kept(b) - kept(a) || a.price - b.price)[0]
}

export const defaultColor = (variant) => variant.colors.find((color) => color.image) ?? variant.colors[0]

// The cart remembers the exact version and colour as "version-id|Colour".
export const cartKey = (variant, color) => (color ? `${variant.id}|${color.name}` : variant.id)

export const quickKey = (product) => {
  const variant = startingVariant(product)
  return cartKey(variant, defaultColor(variant))
}

// Turns a cart key back into what should be shown. Null if it no longer exists.
export function cartItem(products, key) {
  const [id, colorName] = key.split('|')
  for (const product of products) {
    const variant = versions(product).find((v) => v.id === id)
    if (!variant) continue
    const color = variant.colors.find((c) => c.name === colorName) ?? defaultColor(variant)
    return {
      key,
      product,
      name: product.name,
      detail: [...Object.values(variant.options), color?.name].filter(Boolean).join(', '),
      price: variant.price,
      image: color?.image ?? variant.image,
    }
  }
  return null
}
