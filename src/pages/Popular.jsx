import PageLayout from '../components/PageLayout'
import ProductSection from '../components/ProductSection'
import { popularProducts } from '../data'
import { byIds } from '../productGroups'

export default function Popular({ onAdd }) {
  return (
    <PageLayout
      title="Popular picks"
      text="Favourites from across the store."
      showcase={byIds('sony-wh-1000xm6', 'asus-zenbook-14', 'apple-watch-se-3')}
    >
      <ProductSection title="All picks" items={popularProducts} onAdd={onAdd} />
    </PageLayout>
  )
}
