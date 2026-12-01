import { ArrowRight, Headphones, ShieldCheck, Truck, Wallet } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'

const perks = [
  { icon: Truck, title: 'Fast delivery', text: 'To your doorstep' },
  { icon: ShieldCheck, title: 'Warranty cover', text: 'Listed on each product' },
  { icon: Wallet, title: 'Cash on delivery', text: 'Pay when it arrives' },
  { icon: Headphones, title: 'Real support', text: 'Call or message us' },
]

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <div className="wrap relative text-center">
        <motion.p {...rise(0)} className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold tracking-[0.18em] text-white/80 uppercase">
          <span className="size-2 rounded-full bg-volt shadow-[0_0_12px_2px] shadow-volt/70" />
          The new collection
        </motion.p>

        <motion.h1 {...rise(0.08)} className="mx-auto mt-7 max-w-5xl text-[clamp(2.75rem,8.5vw,6.75rem)] leading-[0.98] font-semibold">
          Tech that feels
          <span className="block text-balance bg-gradient-to-rfrom-volt via-emerald-300 to-sky-400 bg-clip-text pb-2 text-transparent">
            ahead of its time.
          </span>
        </motion.h1>

        <motion.p {...rise(0.16)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
          Laptops, audio, wearables and gaming gear, picked for how well they work every single day.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#products" className="group inline-flex items-center justify-center gap-2 rounded-full bg-volt px-8 py-4 font-bold text-ink transition hover:shadow-[0_0_40px] hover:shadow-volt/40">
            Shop products
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </a>
          <a href="#categories" className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 font-bold transition hover:bg-white/10">
            Browse categories
          </a>
        </motion.div>

        <motion.div {...rise(0.34)} className="relative mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-black sm:mt-20">
          <img src="/images/hero-laptop.jpg" alt="Open laptop glowing with colour in a dark room" width={1800} height={1204} fetchPriority="high" className="aspect-[4/3] w-full object-cover sm:aspect-[16/8]" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black via-black/60 to-transparent p-5 pt-24 text-left sm:p-9">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-volt uppercase">Featured</p>
              <h2 className="mt-1 text-xl font-semibold sm:text-3xl">Creator laptops</h2>
            </div>
            <Link to="/laptops" aria-label="See laptops" className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink transition hover:bg-volt">
              <ArrowRight className="size-5 -rotate-45" />
            </Link>
          </div>
        </motion.div>

        <div className="my-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 text-left lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col gap-3 bg-panel p-5 sm:flex-row sm:items-center sm:p-6">
              <Icon className="size-6 shrink-0 text-volt" />
              <div>
                <p className="text-sm font-bold">{title}</p>
                <p className="text-sm text-white/50">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
