import { ImageOff } from 'lucide-react'

// The product's photo, or a labelled placeholder when there is none yet.
export default function ProductImage({ product, compact = false, className = '' }) {
  if (product.image) {
    return <img src={product.image} alt={product.caption ?? product.name} loading="lazy" className={`object-contain ${className}`} />
  }
  return (
    <div role="img" aria-label={`${product.name}: photo coming soon`} className={`flex flex-col items-center justify-center gap-3 p-3 text-center text-ink/40 ${className}`}>
      <ImageOff className={compact ? 'size-5' : 'size-8'} />
      {!compact && (
        <>
          <p className="font-display font-bold text-ink/60">{product.name}</p>
          <p className="text-xs">Photo coming soon</p>
        </>
      )}
    </div>
  )
}
