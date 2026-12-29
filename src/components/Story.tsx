import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const stats = [
  { value: '10', label: 'Años de oficio' },
  { value: '100%', label: 'Materiales nobles' },
  { value: '48h', label: 'Entrega asegurada' },
]

export default function Story() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [-36, 36])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.02, 1.12])

  return (
    <section className="section story" id="marca" ref={ref}>
      <div className="container story-grid">
        <motion.div
          className="story-media"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="story-frame">
            <motion.img
              src={`${import.meta.env.BASE_URL}products/editorial.jpg`}
              alt="Persona con abrigo de cachemira marfil en un atelier de piedra iluminado por luz natural"
              style={{ y: imageY, scale: imageScale }}
              loading="lazy"
            />
          </div>
          <span className="story-tag">Otoño — Invierno 2026</span>
        </motion.div>

        <div className="story-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="dot" /> La maison
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            El oficio de hacer
            <br />
            <span className="outline">las cosas bien.</span>
          </motion.h2>
          <motion.p
            className="story-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Maison Nova nace en Madrid en 2016 como un pequeño taller de punto. Hoy trabajamos con
            artesanos de España, Italia y Portugal que comparten nuestra idea del lujo: menos
            piezas, mejores materiales y tiempo para hacerlas bien.
          </motion.p>
          <motion.p
            className="story-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.18 }}
          >
            Cada prenda se corta y se cose en series cortas, se revisa a mano y lleva un número
            grabado. No seguimos temporadas: creamos objetos que deben durar años.
          </motion.p>

          <div className="story-stats">
            {stats.map((stat, i) => (
              <motion.div
                className="stat"
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
