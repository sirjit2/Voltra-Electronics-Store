import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { categories, store } from '../data'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer id="contact" className="pt-16 sm:pt-24">
      <div className="wrap">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-volt px-6 py-16 text-center text-ink sm:py-24">
            <h2 className="mx-auto max-w-4xl text-balance text-4xl leading-[1.05] font-semibold sm:text-6xl">Not sure which one fits you?</h2>
            <p className="mx-auto mt-5 max-w-lg font-medium text-ink/70">Tell us your budget and how you will use it. We will suggest the right device.</p>
            <a href={`mailto:${store.email}?subject=Help me choose a device`} className="mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-bold text-white transition hover:gap-4">
              Ask our team <ArrowRight className="size-4" />
            </a>
          </div>
        </Reveal>

        <div className="grid gap-10 py-16 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold">{store.name}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/50">Electronics, carefully selected for work, play and everything between.</p>
          </div>
          <nav className="grid grid-cols-2 content-start gap-x-6 gap-y-3 text-sm text-white/60">
            <p className="col-span-2 font-bold text-white">Explore</p>
            <Link to="/popular" className="hover:text-white">Popular picks</Link>
            {categories.filter((category) => !category.hideTile).map((category) => (
              <Link key={category.slug} to={`/${category.slug}`} className="hover:text-white">{category.name}</Link>
            ))}
          </nav>
          <address className="grid content-start gap-3 text-sm text-white/60 not-italic">
            <p className="font-bold text-white">Contact</p>
            <a href={`mailto:${store.email}`} className="flex items-center gap-3 hover:text-white"><Mail className="size-4" />{store.email}</a>
            <a href={`tel:${store.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-3 hover:text-white"><Phone className="size-4" />{store.phone}</a>
            <p className="flex items-center gap-3"><MapPin className="size-4" />{store.address}</p>
          </address>
        </div>

        <p aria-hidden className="bg-gradient-to-b from-white/15 to-transparent bg-clip-text text-center font-display text-[18vw] leading-none font-bold text-transparent select-none xl:text-[15rem]">
          {store.name}
        </p>
        <p className="border-t border-white/10 py-6 text-center text-xs text-white/40">© {new Date().getFullYear()} {store.name}. All rights reserved. <Link to="/credits" className="underline hover:text-white">Photo credits</Link></p>
      </div>
    </footer>
  )
}
