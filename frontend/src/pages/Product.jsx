import { ArrowLeft, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { products } from '../catalog'
import ProductImage from '../components/ProductImage'
import { categories, formatPrice, isApple, priceNote } from '../data'
import { cartKey, defaultColor, optionGroups, startingVariant, switchVariant } from '../variants'

const rise = (index) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.08 + index * 0.07, ease: [0.22, 1, 0.36, 1] },
})

function Choices({ title, values, selected, onSelect }) {
  return (
    <fieldset className="mt-8">
      <legend className="text-sm font-bold">{title}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {values.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === selected}
            onClick={() => onSelect(value)}
            className={`relative rounded-full border px-5 py-2.5 text-sm font-semibold transition active:scale-95 ${
              value === selected ? 'border-ink text-white' : 'border-black/15 bg-white hover:border-ink'
            }`}
          >
            {value === selected && <motion.span layoutId={`choice-${title}`} className="absolute -inset-px rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="relative">{value}</span>
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function Details({ product, onAdd }) {
  const [variant, setVariant] = useState(() => startingVariant(product))
  const [colorName, setColorName] = useState(() => defaultColor(variant)?.name)
  // Another version may not come in the chosen colour; then its own first colour is used.
  const color = variant.colors.find((c) => c.name === colorName) ?? defaultColor(variant)
  const image = color?.image ?? variant.image
  const category = categories.find((c) => c.slug === product.category)
  const back = isApple(product) ? { name: 'Apple', to: '/apple' } : { name: category.name, to: category.page ?? `/${category.slug}` }
  const tagline = variant.tagline || product.tagline
  const navigate = useNavigate()
  // Someone who opened this address directly has no earlier page here to go back to.
  const cameFromSite = useLocation().key !== 'default'
  const goBack = () => (cameFromSite ? navigate(-1) : navigate(back.to))

  return (
    <div className="bg-white text-ink">
      <div className="wrap pt-28 sm:pt-36">
        <motion.button type="button" onClick={goBack} {...rise(0)} className="group inline-flex items-center gap-2 rounded-full bg-neutral-100 py-2.5 pr-5 pl-4 text-sm font-bold transition-colors hover:bg-ink hover:text-white">
          <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
          Back
        </motion.button>
      </div>
      <div className="wrap grid gap-6 pt-4 pb-16 sm:gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="self-start lg:sticky lg:top-32">
          <motion.div key={image} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: 'easeOut' }}>
            <ProductImage product={{ name: [product.name, color?.name].filter(Boolean).join(', '), image }} className="mx-auto aspect-square w-full max-w-xs p-4 sm:max-w-md lg:max-w-none" />
          </motion.div>
          {variant.colors.length > 1 && !color?.image && <p className="text-center text-xs text-ink/45">No photo in {color.name} yet.</p>}
        </div>

        <motion.div {...rise(1)} className="min-w-0">
          <Link to={back.to} className="text-xs font-bold tracking-wider text-ink/45 uppercase hover:text-ink">{back.name}</Link>
          <h1 className="mt-3 text-3xl break-words font-semibold sm:text-5xl">{product.name}</h1>
          {tagline && <p className="mt-3 text-ink/55">{tagline}</p>}

          {optionGroups(product).map((group) => (
            <Choices
              key={group.name}
              title={group.name}
              values={group.values}
              selected={variant.options[group.name]}
              onSelect={(value) => setVariant(switchVariant(product, variant, group.name, value))}
            />
          ))}
          {variant.colors.length > 0 && (
            <Choices title="Colour" values={variant.colors.map((c) => c.name)} selected={color.name} onSelect={setColorName} />
          )}

          <div className="mt-10 border-t border-black/10 pt-8">
            <motion.p key={variant.price} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} aria-live="polite" className="font-display text-4xl font-bold">
              {formatPrice(variant.price)}
            </motion.p>
            <button onClick={() => onAdd(cartKey(variant, color))} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 font-bold text-white transition hover:bg-neutral-700 active:scale-[0.98]">
              <Plus className="size-5" /> Add to cart
            </button>
            <p className="mt-4 text-xs text-ink/50">{priceNote}</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function Product({ onAdd }) {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  if (!product) return <Navigate to="/" replace />
  return <Details key={product.id} product={product} onAdd={onAdd} />
}
