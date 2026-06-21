'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { PRODUCT_BY_SLUG, formatPrice, priceFor } from './products'

export interface CartItem {
  slug: string
  size: string
  color: string
  qty: number
}

interface CartLine extends CartItem {
  key: string
  title: string
  archetype: string
  type: string
  unit: number
  lineTotal: number
}

interface CartState {
  items: CartItem[]
  count: number
  subtotal: number
  lines: CartLine[]
  add: (item: CartItem) => void
  remove: (key: string) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
}

const STORAGE_KEY = 'vibebros.cart.v1'
const CartContext = createContext<CartState | null>(null)

function lineKey(item: CartItem): string {
  return `${item.slug}__${item.size}__${item.color}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[]
        if (Array.isArray(parsed)) setItems(parsed)
      }
    } catch {
      // ignore — corrupted cart is not our incident
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // storage full or denied — fail quietly, cart stays in memory
    }
  }, [items, hydrated])

  const add = useCallback((item: CartItem) => {
    setItems((prev) => {
      const key = lineKey(item)
      const next = [...prev]
      const existingIdx = next.findIndex((i) => lineKey(i) === key)
      if (existingIdx >= 0) {
        const existing = next[existingIdx]
        if (existing) {
          next[existingIdx] = { ...existing, qty: existing.qty + item.qty }
        }
      } else {
        next.push(item)
      }
      return next
    })
  }, [])

  const remove = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => lineKey(i) !== key))
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      prev
        .map((i) => (lineKey(i) === key ? { ...i, qty: Math.max(0, qty) } : i))
        .filter((i) => i.qty > 0),
    )
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const lines = useMemo<CartLine[]>(() => {
    return items
      .map((item): CartLine | null => {
        const product = PRODUCT_BY_SLUG[item.slug]
        if (!product) return null
        const unit = priceFor(product, item.size)
        return {
          ...item,
          key: lineKey(item),
          title: product.title,
          archetype: product.archetype,
          type: product.type,
          unit,
          lineTotal: unit * item.qty,
        }
      })
      .filter((l): l is CartLine => l !== null)
  }, [items])

  const subtotal = useMemo(() => lines.reduce((sum, l) => sum + l.lineTotal, 0), [lines])
  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items])

  const value: CartState = {
    items,
    count,
    subtotal,
    lines,
    add,
    remove,
    setQty,
    clear,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartState {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return ctx
}

export function formatCents(cents: number): string {
  return formatPrice(cents)
}
