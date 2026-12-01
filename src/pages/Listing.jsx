import { Navigate, useParams } from 'react-router'
import PageLayout from '../components/PageLayout'
import ProductSection from '../components/ProductSection'
import { categories } from '../data'
import { inCategory } from '../productGroups'

// Used by the categories that have no custom page, such as /smartwatches.
export default function Listing({ onAdd }) {
  const { slug } = useParams()
  const category = categories.find((entry) => entry.slug === slug)
  if (!category) return <Navigate to="/" replace />
  // Apple-only categories live on the Apple page.
  if (category.hideTile) return <Navigate to="/apple" replace />

  const items = inCategory(slug)

  return (
    <PageLayout title={category.name} showcase={items.slice(0, 3)}>
      <ProductSection key={slug} title={`All ${category.name === 'iPhones' ? category.name : category.name.toLowerCase()}`} items={items} onAdd={onAdd} />
    </PageLayout>
  )
}
