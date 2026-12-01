import { MotionConfig } from 'motion/react'
import { useState } from 'react'
import CartDrawer from './components/CartDrawer'
import Categories from './components/Categories'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Products from './components/Products'
import Spotlight from './components/Spotlight'
import { useCart } from './useCart'

export default function App() {
  const cart = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [filter, setFilter] = useState('All')

  const add = (id) => {
    cart.change(id, 1)
    setCartOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <Header count={cart.count} onCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Categories onSelect={setFilter} />
        <Products filter={filter} onFilter={setFilter} onAdd={add} />
        <Spotlight onAdd={add} />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
    </MotionConfig>
  )
}
