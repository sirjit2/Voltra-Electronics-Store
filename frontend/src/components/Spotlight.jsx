import { BatteryCharging, Bluetooth, Plus, Waves } from 'lucide-react'
import { motion } from 'motion/react'
import { products } from '../catalog'
import { formatPrice } from '../data'
import { quickKey } from '../variants'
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
    <section id="spotlight" className="wrap py-16 sm:py-32">
      {/* Phones: heading, photo, description. Wide screens: photo beside both. */}
      <div className="grid overflow-hidden rounded-[2.5rem] border border-white/10 bg-panel lg:grid-cols-2 lg:grid-rows-[1fr_auto]">
        <Reveal className="p-7 sm:px-14 sm:pt-14 lg:col-start-2 lg:row-start-1 lg:self-end lg:pb-0">
          <p className="text-xs font-bold tracking-[0.2em] text-white/60 uppercase">In the spotlight</p>
          <h2 className="mt-4 text-3xl leading-[1.05] font-semibold sm:text-5xl">
            Silence the noise. <span className="block text-white/40">Keep the music.</span>
          </h2>
        </Reveal>
        <div className="relative min-h-80 overflow-hidden bg-[#c4a391] sm:min-h-96 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <motion.img
            src="/images/headphones-studio.jpg"
            alt="Black wireless over-ear headphones"
            loading="lazy"
            className="absolute inset-0 size-full object-cover object-[50%_65%]"
            initial={{ scale: 1.2 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="p-7 sm:px-14 sm:pb-14 lg:col-start-2 lg:row-start-2">
          <ul className="space-y-6 lg:mt-10">
            {features.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <Reveal className="flex gap-4" delay={index * 0.12}>
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/5 text-white">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="text-sm text-white/55">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-7 sm:mt-10 sm:justify-start sm:pt-8">
            <div>
              <p className="text-sm text-white/50">{spotlight.name}</p>
              <p className="font-display text-3xl font-bold">{formatPrice(spotlight.price)}</p>
            </div>
            <button onClick={() => onAdd(quickKey(spotlight))} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-ink transition hover:shadow-[0_0_40px] hover:shadow-white/30 active:scale-95 sm:w-auto">
              <Plus className="size-4" /> Add to cart
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
