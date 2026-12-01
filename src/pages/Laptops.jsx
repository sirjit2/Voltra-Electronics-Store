import PageLayout from '../components/PageLayout'
import ProductSection from '../components/ProductSection'
import { byIds, inCategory } from '../productGroups'

// MacBooks are listed on the Apple page, not here.
export default function Laptops({ onAdd }) {
  const laptops = inCategory('laptops').filter((product) => !product.name.startsWith('Apple '))
  const isGaming = (product) => product.tagline.includes('RTX')

  return (
    <PageLayout
      title="Laptops"
      text="Thin Windows laptops and gaming machines."
      showcase={byIds('dell-xps-13-9350', 'acer-swift-go-14', 'asus-zenbook-14')}
    >
      <ProductSection title="Windows" items={laptops.filter((product) => !isGaming(product))} onAdd={onAdd} />
      <ProductSection title="Gaming" items={laptops.filter(isGaming)} onAdd={onAdd} />
    </PageLayout>
  )
}
