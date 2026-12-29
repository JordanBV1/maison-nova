import { motion, type Variants } from 'motion/react'
import { products } from '../data/products'
import ProductCard from './ProductCard'

const head: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Products() {
  return (
    <section className="section" id="coleccion">
      <div className="container">
        <motion.div
          className="section-head"
          variants={head}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <div>
            <p className="eyebrow">
              <span className="dot" /> La colección
            </p>
            <h2 className="section-title">
              Las piezas <span className="outline">de la casa</span>
            </h2>
          </div>
          <p className="section-note">
            Seis piezas atemporales en cachemira, algodón pima y piel. Confeccionadas en talleres
            familiares y numeradas a mano. Sin reposiciones.
          </p>
        </motion.div>

        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
