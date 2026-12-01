import PageLayout from '../components/PageLayout'
import ProductTabs from '../components/ProductTabs'
import { byIds, inCategory } from '../productGroups'

export default function Accessories({ onAdd }) {
  const tabs = [
    { label: 'Keyboards', items: inCategory('keyboards') },
    { label: 'Mice', items: inCategory('mice') },
    { label: 'Mouse pads', items: inCategory('mousepads') },
    { label: 'Webcams', items: inCategory('webcams') },
  ]

  return (
    <PageLayout title="Accessories" showcase={byIds('logitech-mx-keys-s', 'logitech-mx-master-3s', 'logitech-brio-4k')}>
      <ProductTabs tabs={tabs} onAdd={onAdd} />
    </PageLayout>
  )
}
