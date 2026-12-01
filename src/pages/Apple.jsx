import PageLayout from '../components/PageLayout'
import ProductSection from '../components/ProductSection'
import { byIds } from '../productGroups'

export default function Apple({ onAdd }) {
  return (
    <PageLayout
      title="Apple"
      text="Mac, Apple Watch and AirPods in one place."
      showcase={byIds('apple-airpods-max-2', 'macbook-air-13-m5', 'apple-watch-series-11')}
    >
      <ProductSection title="Mac" items={byIds('macbook-air-13-m5', 'macbook-air-15-m5')} onAdd={onAdd} />
      <ProductSection title="Apple Watch" items={byIds('apple-watch-series-11', 'apple-watch-se-3')} onAdd={onAdd} />
      <ProductSection title="AirPods" items={byIds('apple-airpods-pro-3', 'apple-airpods-max-2')} onAdd={onAdd} />
    </PageLayout>
  )
}
