import { products } from './catalog'
import { isApple } from './data'

// Apple products are left out: they belong to the Apple page.
export const inCategory = (...categories) => products.filter((product) => categories.includes(product.category) && !isApple(product))

export const byIds = (...ids) => ids.map((id) => products.find((product) => product.id === id))
