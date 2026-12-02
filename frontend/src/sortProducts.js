const byName = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })

export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: low to high', compare: (a, b) => a.price - b.price },
  { value: 'price-high', label: 'Price: high to low', compare: (a, b) => b.price - a.price },
  { value: 'name-az', label: 'Name: A to Z', compare: byName },
  { value: 'name-za', label: 'Name: Z to A', compare: (a, b) => byName(b, a) },
]

// Returns a sorted copy. "Featured" keeps the original order.
export function sortProducts(items, value) {
  const compare = sortOptions.find((option) => option.value === value)?.compare
  return compare ? [...items].sort(compare) : items
}
