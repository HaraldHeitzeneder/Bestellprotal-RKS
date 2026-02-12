"use client"

import * as React from "react"
import type { CartItem, Product } from "./types"

interface CartContextValue {
  items: CartItem[]
  addItem: (product: Product, quantity?: number, notes?: string, bundleId?: string, bundleName?: string) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  updateNotes: (productId: string, notes: string) => void
  clearCart: () => void
  totalItems: number
  totalAmount: number
  isCartOpen: boolean
  setCartOpen: (open: boolean) => void
}

const CartContext = React.createContext<CartContextValue | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([])
  const [isCartOpen, setCartOpen] = React.useState(false)
  const [initialized, setInitialized] = React.useState(false)

  // Load cart from localStorage
  React.useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("rdmat-cart") : null
    if (stored) {
      try {
        setItems(JSON.parse(stored))
      } catch {
        // ignore invalid data
      }
    }
    setInitialized(true)
  }, [])

  // Persist to localStorage
  React.useEffect(() => {
    if (initialized) {
      localStorage.setItem("rdmat-cart", JSON.stringify(items))
    }
  }, [items, initialized])

  const addItem = React.useCallback(
    (product: Product, quantity = 1, notes?: string, bundleId?: string, bundleName?: string) => {
      setItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id && item.bundleId === bundleId)
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id && item.bundleId === bundleId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        }
        return [...prev, { product, quantity, notes, bundleId, bundleName }]
      })
      setCartOpen(true)
    },
    []
  )

  const removeItem = React.useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId))
  }, [])

  const updateQuantity = React.useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.product.id !== productId))
      return
    }
    setItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    )
  }, [])

  const updateNotes = React.useCallback((productId: string, notes: string) => {
    setItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, notes } : item))
    )
  }, [])

  const clearCart = React.useCallback(() => {
    setItems([])
  }, [])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalAmount = items.reduce((sum, item) => sum + item.product.unitPrice * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, updateNotes, clearCart, totalItems, totalAmount, isCartOpen, setCartOpen }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = React.useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
