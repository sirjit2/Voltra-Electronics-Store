import { products } from './catalog'
import { isApple } from './data'

// Apple products are left out: they belong to the Apple page.
export const inCategory = (...categories) => products.filter((product) => categories.includes(product.category) && !isApple(product))

// An id of one version finds the model it belongs to.
export const byIds = (...ids) => ids.map((id) => products.find((product) => product.id === id || product.variants?.some((variant) => variant.id === id)))
