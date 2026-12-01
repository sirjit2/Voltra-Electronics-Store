import PageLayout from '../components/PageLayout'
import ProductSection from '../components/ProductSection'
import { byIds } from '../productGroups'

export default function Gaming({ onAdd }) {
  return (
    <PageLayout
      title="Gaming"
      text="Consoles, VR and gaming laptops."
      showcase={byIds('asus-tuf-a15', 'nintendo-switch-2', 'acer-nitro-v15')}
    >
      <ProductSection title="Consoles" items={byIds('ps5-slim-disc', 'nintendo-switch-2')} onAdd={onAdd} />
      <ProductSection title="Virtual reality" items={byIds('meta-quest-3s')} onAdd={onAdd} />
      <ProductSection title="Gaming laptops" items={byIds('asus-tuf-a15', 'acer-nitro-v15')} onAdd={onAdd} />
    </PageLayout>
  )
}
