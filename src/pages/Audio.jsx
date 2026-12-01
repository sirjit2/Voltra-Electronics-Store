import PageLayout from '../components/PageLayout'
import ProductSection from '../components/ProductSection'
import { byIds, inCategory } from '../productGroups'

export default function Audio({ onAdd }) {
  return (
    <PageLayout
      title="Audio"
      text="Headphones, earbuds and speakers."
      showcase={byIds('sony-wh-1000xm6', 'apple-airpods-pro-3', 'jbl-charge-6')}
    >
      <ProductSection title="Headphones" items={inCategory('headphones')} onAdd={onAdd} />
      <ProductSection title="Earbuds" items={inCategory('earbuds')} onAdd={onAdd} />
      <ProductSection title="Speakers" items={inCategory('speakers')} onAdd={onAdd} />
    </PageLayout>
  )
}
