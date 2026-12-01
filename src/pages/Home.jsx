import Categories from '../components/Categories'
import Hero from '../components/Hero'
import Products from '../components/Products'
import Spotlight from '../components/Spotlight'

export default function Home({ onAdd }) {
  return (
    <>
      <Hero />
      <Categories />
      <Products onAdd={onAdd} />
      <Spotlight onAdd={onAdd} />
    </>
  )
}
