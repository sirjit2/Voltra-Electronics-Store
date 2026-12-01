import { MotionConfig } from 'motion/react'
import { useState } from 'react'
import { Route, Routes } from 'react-router'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Header from './components/Header'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import Listing from './pages/Listing'
import { useCart } from './useCart'

export default function App() {
  const cart = useCart()
  const [cartOpen, setCartOpen] = useState(false)

  const add = (id) => {
    cart.change(id, 1)
    setCartOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <Header count={cart.count} onCart={() => setCartOpen(true)} />
      <main>
        <Routes>
          <Route path="/" element={<Home onAdd={add} />} />
          <Route path="/:slug" element={<Listing onAdd={add} />} />
          <Route path="*" element={<Home onAdd={add} />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
    </MotionConfig>
  )
}
