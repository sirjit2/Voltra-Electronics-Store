import PageLayout from '../components/PageLayout'
import ProductTabs from '../components/ProductTabs'
import { products } from '../catalog'
import { byIds } from '../productGroups'

export default function Apple({ onAdd }) {
  const apple = products.filter((product) => product.name.startsWith('Apple '))
  const of = (...categories) => apple.filter((product) => categories.includes(product.category))
  const tabs = [
    { label: 'Mac', items: of('laptops', 'desktops') },
    { label: 'iPhone', items: of('iphones') },
    { label: 'iPad', items: of('ipads') },
    { label: 'AirPods', items: of('earbuds', 'headphones') },
    { label: 'Apple Watch', items: of('smartwatches') },
    { label: 'Accessories', items: of('apple-accessories') },
  ]

  return (
    <PageLayout
      title="Apple"
      showcase={byIds('apple-airpods-max-2', 'macbook-air-13-m5', 'apple-watch-series-11')}
    >
      <ProductTabs tabs={tabs} onAdd={onAdd} />
    </PageLayout>
  )
}
