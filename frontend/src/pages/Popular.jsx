import PageLayout from '../components/PageLayout'
import ProductTabs from '../components/ProductTabs'
import { popularProducts } from '../catalog'
import { categories } from '../data'
import { byIds } from '../productGroups'

export default function Popular({ onAdd }) {
  const tabs = [
    { label: 'All', items: popularProducts },
    ...categories
      .map((category) => ({ label: category.name, items: popularProducts.filter((product) => product.category === category.slug) }))
      .filter((tab) => tab.items.length > 0),
  ]

  return (
    <PageLayout
      title="Popular picks"
      showcase={byIds('sony-wh-1000xm6', 'asus-zenbook-14', 'galaxy-watch9')}
    >
      <ProductTabs tabs={tabs} onAdd={onAdd} />
    </PageLayout>
  )
}
