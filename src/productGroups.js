import { products } from './data'

export const inCategory = (...categories) => products.filter((product) => categories.includes(product.category))

export const byIds = (...ids) => ids.map((id) => products.find((product) => product.id === id))
