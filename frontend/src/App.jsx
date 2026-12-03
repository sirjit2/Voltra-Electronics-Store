import { motion, MotionConfig } from 'motion/react'
import { useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Header from './components/Header'
import ScrollManager from './components/ScrollManager'
import Credits from './pages/Credits'
import Console from './pages/Console'
import Accessories from './pages/Accessories'
import Audio from './pages/Audio'
import Apple from './pages/Apple'
import Laptops from './pages/Laptops'
import Popular from './pages/Popular'
import Product from './pages/Product'
import Search from './pages/Search'
import Home from './pages/Home'
import Listing from './pages/Listing'
import { useCart } from './useCart'

export default function App() {
  const cart = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const { pathname } = useLocation()

  const add = (key) => {
    cart.change(key, 1)
    setCartOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <Header count={cart.count} onCart={() => setCartOpen(true)} onAdd={add} />
      {/* A new key per page makes each page and its footer fade in. */}
      <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: 'easeOut' }}>
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home onAdd={add} />} />
            <Route path="/credits" element={<Credits />} />
            <Route path="/search" element={<Search onAdd={add} />} />
            <Route path="/popular" element={<Popular onAdd={add} />} />
            <Route path="/laptops" element={<Laptops onAdd={add} />} />
            <Route path="/apple" element={<Apple onAdd={add} />} />
            <Route path="/audio" element={<Audio onAdd={add} />} />
            <Route path="/accessories" element={<Accessories onAdd={add} />} />
            <Route path="/console" element={<Console onAdd={add} />} />
            <Route path="/product/:id" element={<Product onAdd={add} />} />
            <Route path="/:slug" element={<Listing onAdd={add} />} />
            <Route path="*" element={<Home onAdd={add} />} />
          </Routes>
        </main>
        <Footer />
      </motion.div>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
    </MotionConfig>
  )
}
