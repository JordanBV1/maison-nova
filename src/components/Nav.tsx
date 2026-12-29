import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useCart } from '../lib/cart'

export default function Nav() {
  const { count, open } = useCart()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled(value > 24)
  })

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a className="logo" href="#inicio" aria-label="Maison Nova — inicio">
          Maison <span>Nova</span>
        </a>

        <nav className="nav-links" aria-label="Principal">
          <a href="#coleccion">Colección</a>
          <a href="#marca">La maison</a>
        </nav>

        <button type="button" className="cart-btn" onClick={open} aria-label={`Abrir bolsa, ${count} artículos`}>
          Bolsa
          <motion.span
            key={count}
            className="cart-count"
            initial={{ scale: 1.6 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          >
            {count}
          </motion.span>
        </button>
      </div>
    </header>
  )
}
