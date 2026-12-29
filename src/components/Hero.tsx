import { motion, type Variants } from 'motion/react'
import Monogram3D from './Monogram3D'

const line: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}

const word: Variants = {
  hidden: { y: '115%' },
  show: { y: '0%', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

const fade: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut', delay: 0.45 } },
}

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="dot" /> Colección Otoño — Invierno 2026
          </motion.p>

          <motion.h1 className="hero-title" variants={line} initial="hidden" animate="show">
            <span className="hero-line">
              <motion.span variants={word}>Nueva</motion.span>
            </span>
            <span className="hero-line">
              <motion.span variants={word} className="outline">
                Colección
              </motion.span>
            </span>
          </motion.h1>

          <motion.p className="hero-text" variants={fade} initial="hidden" animate="show">
            Piezas atemporales confeccionadas en talleres familiares de España e Italia. Cachemira,
            seda y piel en ediciones numeradas a mano.
          </motion.p>

          <motion.div className="hero-actions" variants={fade} initial="hidden" animate="show">
            <a className="btn btn-primary" href="#coleccion">
              Descubrir la colección
              <span aria-hidden="true">↓</span>
            </a>
            <a className="btn btn-ghost" href="#marca">
              La maison
            </a>
          </motion.div>

          <motion.ul className="hero-perks" variants={fade} initial="hidden" animate="show">
            <li>Envío asegurado</li>
            <li>Devoluciones en 30 días</li>
            <li>Piezas numeradas</li>
          </motion.ul>
        </div>

        <motion.div
          className="hero-stage"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <div className="stage-glow" aria-hidden="true" />
          <Monogram3D />
          <span className="stage-hint">Monograma Maison Nova</span>
        </motion.div>
      </div>
    </section>
  )
}
