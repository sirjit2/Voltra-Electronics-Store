import PageLayout from '../components/PageLayout'
import { products } from '../catalog'
import { photos } from '../photos'

export default function Credits() {
  return (
    <PageLayout title="Photo credits" note="">
      <div className="wrap py-10">
        <p className="mt-3 max-w-2xl text-sm text-ink/60">
          This is a portfolio demo. Product images come from brand and retailer pages and remain the property of their owners. Pictures of other colours come from Evo Store product pages.
        </p>
        <ul className="mt-8 divide-y divide-ink/10">
          {products.filter((product) => photos[product.id]?.source).map((product) => {
            const { source } = photos[product.id]
            const site = new URL(source).hostname.replace(/^www\./, '')
            return (
              <li key={product.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <span className="font-bold">{product.name}</span>
                <a href={source} target="_blank" rel="noreferrer" className="text-ink/60 underline hover:text-ink">{site}{photos[product.id].license ? ` · ${photos[product.id].author}, ${photos[product.id].license}` : ''}</a>
              </li>
            )
          })}
        </ul>
      </div>
    </PageLayout>
  )
}
