import { BatteryCharging, Bluetooth, Plus, Waves } from 'lucide-react'
import { products } from '../catalog'
import { formatPrice } from '../data'
import Reveal from './Reveal'

const features = [
  { icon: Waves, title: 'Rich, balanced sound', text: 'Full bass without losing the vocals.' },
  { icon: BatteryCharging, title: 'Long listening', text: 'Made to last through your working day.' },
  { icon: Bluetooth, title: 'Wireless freedom', text: 'Pair with your phone or laptop in seconds.' },
]

export default function Spotlight({ onAdd }) {
  const spotlight = products.find((product) => product.id === 'sony-wh-1000xm6')
  if (!spotlight) return null

  return (
    <section id="spotlight" className="wrap py-24 sm:py-32">
      <div className="grid overflow-hidden rounded-[2.5rem] border border-white/10 bg-panel lg:grid-cols-2">
        <div className="relative min-h-96 bg-[#c4a391]">
          <img src="/images/headphones-studio.jpg" alt="Black wireless over-ear headphones" loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_65%]" />
        </div>
        <Reveal className="p-8 sm:p-14">
          <p className="text-xs font-bold tracking-[0.2em] text-white/60 uppercase">In the spotlight</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Silence the noise. <span className="text-white/40">Keep the music.</span>
          </h2>
          <ul className="mt-10 space-y-6">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/5 text-white">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-white/55">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-8">
            <div>
              <p className="text-sm text-white/50">{spotlight.name}</p>
              <p className="font-display text-3xl font-bold">{formatPrice(spotlight.price)}</p>
            </div>
            <button onClick={() => onAdd(spotlight.id)} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-ink transition hover:shadow-[0_0_40px] hover:shadow-white/30">
              <Plus className="size-4" /> Add to cart
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
