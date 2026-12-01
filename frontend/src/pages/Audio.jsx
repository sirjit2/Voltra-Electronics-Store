import PageLayout from '../components/PageLayout'
import ProductTabs from '../components/ProductTabs'
import { byIds, inCategory } from '../productGroups'

export default function Audio({ onAdd }) {
  const tabs = [
    { label: 'Headphones', items: inCategory('headphones') },
    { label: 'Earbuds', items: inCategory('earbuds') },
    { label: 'Speakers', items: inCategory('speakers') },
  ]

  return (
    <PageLayout
      title="Audio"
      showcase={byIds('sony-wh-1000xm6', 'galaxy-buds4-pro', 'jbl-charge-6')}
    >
      <ProductTabs tabs={tabs} onAdd={onAdd} />
    </PageLayout>
  )
}
