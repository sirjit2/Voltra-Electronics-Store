import PageLayout from '../components/PageLayout'
import ProductTabs from '../components/ProductTabs'
import { byIds, inCategory } from '../productGroups'

export default function Console({ onAdd }) {
  const isHeadset = (product) => product.name.startsWith('Meta Quest')
  const tabs = [
    { label: 'Consoles', items: inCategory('console').filter((product) => !isHeadset(product)) },
    { label: 'Virtual reality', items: inCategory('console').filter(isHeadset) },
  ]

  return (
    <PageLayout title="Console" showcase={byIds('ps5-fat-disc', 'nintendo-switch-2', 'meta-quest-3s')}>
      <ProductTabs tabs={tabs} onAdd={onAdd} />
    </PageLayout>
  )
}
