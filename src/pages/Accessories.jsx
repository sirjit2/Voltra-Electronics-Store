import PageLayout from '../components/PageLayout'
import ProductSection from '../components/ProductSection'
import { byIds, inCategory } from '../productGroups'

export default function Accessories({ onAdd }) {
  return (
    <PageLayout
      title="Accessories"
      showcase={byIds('logitech-k380', 'logitech-mx-keys-s', 'logitech-mx-keys-s-combo')}
    >
      <ProductSection title="Keyboards" items={inCategory('keyboards')} onAdd={onAdd} />
    </PageLayout>
  )
}
