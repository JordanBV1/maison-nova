import { useRef, useState, type MouseEvent } from 'react'
import { motion, useMotionValue, useSpring, type Variants } from 'motion/react'
import type { Product } from '../data/products'
import { euro, useCart } from '../lib/cart'

const reveal: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef<number | null>(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(my, { stiffness: 260, damping: 22, mass: 0.4 })
  const rotateY = useSpring(mx, { stiffness: 260, damping: 22, mass: 0.4 })

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    mx.set(px * 8)
    my.set(-py * 8)
  }

  function handleLeave() {
    mx.set(0)
    my.set(0)
  }

  function handleAdd() {
    add(product)
    setAdded(true)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      className="pcard"
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: (index % 3) * 0.08 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d' }}
    >
      <div className="pcard-media">
        <img src={product.image} alt={`${product.name} — ${product.colorway}`} loading="lazy" />
        {product.badge && <span className="pcard-badge">{product.badge}</span>}
        <span className="pcard-cat">{product.category}</span>
      </div>

      <div className="pcard-body">
        <div className="pcard-info">
          <h3>{product.name}</h3>
          <p>{product.colorway}</p>
        </div>
        <span className="pcard-price">{euro(product.price)}</span>
      </div>

      <motion.button
        type="button"
        className={`pcard-add${added ? ' is-added' : ''}`}
        onClick={handleAdd}
        whileTap={{ scale: 0.96 }}
        aria-label={`Añadir ${product.name} a la bolsa`}
      >
        {added ? 'Añadido ✓' : 'Añadir a la bolsa'}
        {!added && <span aria-hidden="true">+</span>}
      </motion.button>
    </motion.article>
  )
}
