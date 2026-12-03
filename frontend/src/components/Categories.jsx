import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { categories } from '../data'
import Reveal from './Reveal'
import Swipe from './Swipe'

export default function Categories() {
  return (
    <section id="categories" className="wrap py-16 sm:py-32">
      <Reveal>
        <p className="text-xs font-bold tracking-[0.2em] text-white/60 uppercase">Shop by category</p>
        <h2 className="mt-4 max-w-2xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
          Find your next <span className="text-white/40">favourite device.</span>
        </h2>
      </Reveal>

      <div className="mt-8 sm:mt-12">
      <Swipe className="sm:grid-cols-2 lg:grid-cols-12">
        {categories.filter((category) => !category.hideTile).map((category, index) => (
          <Reveal key={category.name} className={category.span} delay={(index % 3) * 0.1}>
            <Link to={`/${category.slug}`} className="group relative block h-96 overflow-hidden rounded-[2rem] bg-panel transition-transform active:scale-[0.98] sm:h-[26rem]">
              <img src={category.image} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-8">
                <div>
                  <h3 className="text-2xl font-semibold sm:text-3xl">{category.name}</h3>
                  <p className="mt-1 text-sm text-white/70">{category.blurb}</p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-white group-hover:text-ink">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </Swipe>
      </div>
    </section>
  )
}
