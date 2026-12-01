// All store content lives here. Replace the sample values with real ones before launch.

export const store = {
  name: 'Voltra',
  email: 'hello@example.com',
  phone: '+977 00-0000000',
  address: 'Your street, Kathmandu, Nepal',
}

export const formatPrice = (amount) => `Rs. ${amount.toLocaleString('en-IN')}`

export const products = [
  { id: 'pulse-over-ear', name: 'Pulse Over-Ear', tagline: 'Wireless, deep bass, soft cushions', category: 'Audio', price: 8999, oldPrice: 10999, image: '/images/headphones-yellow.jpg' },
  { id: 'orbit-watch', name: 'Orbit Watch', tagline: 'Minimal body, bright round display', category: 'Wearables', price: 12499, image: '/images/watch-white.jpg' },
  { id: 'air-book-15', name: 'AeroBook 15', tagline: 'Slim aluminium laptop for work', category: 'Computing', price: 104999, oldPrice: 112999, image: '/images/laptop-desk.jpg' },
  { id: 'buds-trio', name: 'Drift Earbuds', tagline: 'Pocket case, clear calls', category: 'Audio', price: 4999, image: '/images/earbuds.jpg' },
  { id: 'type-slim', name: 'Type Slim Keyboard', tagline: 'Low-profile wireless typing', category: 'Computing', price: 6499, image: '/images/keyboard.jpg' },
  { id: 'vista-vr', name: 'Vista VR Headset', tagline: 'Standalone, no cables needed', category: 'Gaming', price: 54999, image: '/images/vr.jpg' },
  { id: 'studio-speaker', name: 'Hearth Bookshelf Speaker', tagline: 'Warm, room-filling sound', category: 'Audio', price: 15999, oldPrice: 17999, image: '/images/speaker.jpg' },
  { id: 'fit-square', name: 'Orbit Square', tagline: 'Fitness tracking on your wrist', category: 'Wearables', price: 18999, image: '/images/watch-square.jpg' },
]

export const categories = [
  { name: 'Gaming', blurb: 'Towers, monitors and gear that keep up', image: '/images/setup.jpg', span: 'lg:col-span-7' },
  { name: 'Audio', blurb: 'Headphones, buds and speakers', image: '/images/headphones-studio.jpg', span: 'lg:col-span-5' },
  { name: 'Wearables', blurb: 'Watches for every day', image: '/images/watch-square.jpg', span: 'lg:col-span-5' },
  { name: 'Computing', blurb: 'Laptops, keyboards and desk essentials', image: '/images/laptop-desk.jpg', span: 'lg:col-span-7' },
]
