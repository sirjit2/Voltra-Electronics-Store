import PageLayout from '../components/PageLayout'
import ProductTabs from '../components/ProductTabs'
import { byIds, inCategory } from '../productGroups'

// MacBooks are listed on the Apple page, not here.
export default function Laptops({ onAdd }) {
  const laptops = inCategory('laptops').filter((product) => !product.name.startsWith('Apple '))
  const isGaming = (product) => product.tagline.includes('RTX')

  const tabs = [
    { label: 'Windows', items: laptops.filter((product) => !isGaming(product)) },
    { label: 'Gaming', items: laptops.filter(isGaming) },
  ]

  return (
    <PageLayout
      title="Laptops"
      showcase={byIds('dell-xps-13-9350', 'acer-swift-go-14', 'asus-zenbook-14')}
    >
      <ProductTabs tabs={tabs} onAdd={onAdd} />
    </PageLayout>
  )
}
