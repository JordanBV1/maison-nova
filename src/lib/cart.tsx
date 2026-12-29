import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '../data/products'

export type CartLine = { product: Product; qty: number }

type CartContextValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  shipping: number
  total: number
  isOpen: boolean
  add: (product: Product) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  open: () => void
  close: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0)
    const subtotal = lines.reduce((sum, line) => sum + line.qty * line.product.price, 0)

    return {
      lines,
      count,
      subtotal,
      shipping: 0,
      total: subtotal,
      isOpen,
      add: (product) => {
        setLines((prev) => {
          const existing = prev.find((line) => line.product.id === product.id)
          if (existing) {
            return prev.map((line) =>
              line.product.id === product.id ? { ...line, qty: line.qty + 1 } : line,
            )
          }
          return [...prev, { product, qty: 1 }]
        })
        setIsOpen(true)
      },
      setQty: (id, qty) => {
        setLines((prev) =>
          qty <= 0
            ? prev.filter((line) => line.product.id !== id)
            : prev.map((line) => (line.product.id === id ? { ...line, qty } : line)),
        )
      },
      remove: (id) => setLines((prev) => prev.filter((line) => line.product.id !== id)),
      clear: () => setLines([]),
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }
  }, [lines, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}

export const euro = (n: number) =>
  new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: Number.isInteger(n) ? 0 : 2,
  }).format(n)
