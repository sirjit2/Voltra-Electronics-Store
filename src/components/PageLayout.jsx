import { priceNote } from '../data'

// Shared by the inner pages: a white banner with a product line-up, then grey sections.
export default function PageLayout({ title, text, showcase = [], note = priceNote, children }) {
  return (
    <div className="bg-white text-ink">
      <div className="wrap pt-32 pb-10 text-center sm:pt-40">
        <h1 className="text-5xl font-semibold sm:text-8xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink/60">{text}</p>
        {showcase.length > 0 && (
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 items-center gap-4">
            {showcase.map((product) => (
              <img key={product.id} src={product.image} alt={product.name} className="aspect-square w-full object-contain" />
            ))}
          </div>
        )}
      </div>

      <div className="bg-neutral-100 [&>section:nth-of-type(even)]:bg-neutral-200/60">
        {children}
        {note && <p className="px-5 py-10 text-center text-xs text-ink/50">{note}</p>}
      </div>
    </div>
  )
}
