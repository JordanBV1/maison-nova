import { CartProvider } from './lib/cart'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Products from './components/Products'
import Story from './components/Story'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'

export default function App() {
  return (
    <CartProvider>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Products />
        <Story />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  )
}
