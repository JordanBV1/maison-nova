import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { euro, useCart } from '../lib/cart'

export default function CartDrawer() {
  const { lines, count, subtotal, shipping, total, isOpen, close, setQty, remove, clear } = useCart()
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      const id = window.setTimeout(() => setDone(false), 300)
      return () => window.clearTimeout(id)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, close])

  function goToCollection() {
    close()
    window.setTimeout(() => {
      document.getElementById('coleccion')?.scrollIntoView({ behavior: 'smooth' })
    }, 250)
  }

  function checkout() {
    setDone(true)
    clear()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="overlay"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Tu bolsa"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            <div className="drawer-head">
              <h2>Tu bolsa {count > 0 && <span>({count})</span>}</h2>
              <button type="button" className="icon-btn" onClick={close} aria-label="Cerrar bolsa">
                ✕
              </button>
            </div>

            {done ? (
              <div className="drawer-success">
                <motion.div
                  className="success-mark"
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                >
                  ✓
                </motion.div>
                <h3>Pedido de muestra preparado</h3>
                <p>
                  Esto es una tienda de demostración. No se ha cobrado nada ni se ha enviado ningún
                  pedido.
                </p>
                <button type="button" className="btn btn-primary" onClick={goToCollection}>
                  Seguir descubriendo
                </button>
              </div>
            ) : lines.length === 0 ? (
              <div className="drawer-empty">
                <span className="empty-mark" aria-hidden="true">
                  ◌
                </span>
                <h3>Tu bolsa está vacía</h3>
                <p>Descubre las piezas de la colección.</p>
                <button type="button" className="btn btn-primary" onClick={goToCollection}>
                  Ver la colección
                </button>
              </div>
            ) : (
              <>
                <ul className="drawer-lines">
                  <AnimatePresence initial={false}>
                    {lines.map((line) => (
                      <motion.li
                        key={line.product.id}
                        className="line"
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <img src={line.product.image} alt={line.product.name} />
                        <div className="line-info">
                          <strong>{line.product.name}</strong>
                          <span>{line.product.colorway}</span>
                          <div className="qty" role="group" aria-label={`Cantidad de ${line.product.name}`}>
                            <button
                              type="button"
                              onClick={() => setQty(line.product.id, line.qty - 1)}
                              aria-label="Quitar una unidad"
                            >
                              −
                            </button>
                            <span>{line.qty}</span>
                            <button
                              type="button"
                              onClick={() => setQty(line.product.id, line.qty + 1)}
                              aria-label="Añadir una unidad"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <div className="line-side">
                          <span className="line-price">{euro(line.product.price * line.qty)}</span>
                          <button
                            type="button"
                            className="line-remove"
                            onClick={() => remove(line.product.id)}
                            aria-label={`Quitar ${line.product.name}`}
                          >
                            Quitar
                          </button>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="drawer-foot">
                  <dl className="totals">
                    <div>
                      <dt>Subtotal</dt>
                      <dd>{euro(subtotal)}</dd>
                    </div>
                    <div>
                      <dt>Envío asegurado</dt>
                      <dd>{shipping === 0 ? 'Cortesía' : euro(shipping)}</dd>
                    </div>
                    <div className="grand">
                      <dt>Total</dt>
                      <dd>{euro(total)}</dd>
                    </div>
                  </dl>
                  <motion.button
                    type="button"
                    className="btn btn-primary btn-block"
                    onClick={checkout}
                    whileTap={{ scale: 0.98 }}
                  >
                    Tramitar pedido
                  </motion.button>
                  <p className="demo-note">Demostración: no se procesa ningún pago real.</p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
