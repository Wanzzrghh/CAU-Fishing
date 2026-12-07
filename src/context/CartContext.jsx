import { createContext, useContext, useEffect, useState } from 'react'

const CART_STORAGE_KEY = 'cau-cart'
const CartContext = createContext(null)

function normalizeQuantity(unit, quantity) {
  const value = Number(quantity)

  if (!Number.isFinite(value)) return null
  if (unit === 'Wadah') return Number.isInteger(value) && value >= 1 ? value : null

  return value >= 0.5 && Math.round(value * 2) === value * 2 ? value : null
}

function readCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY))
    if (!Array.isArray(savedCart)) return []

    return savedCart.filter((item) => (
      item && typeof item.id === 'string' && typeof item.name === 'string'
      && Number.isFinite(item.price) && typeof item.unit === 'string'
      && normalizeQuantity(item.unit, item.quantity) !== null
    ))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  function addItem(product, quantity) {
    const validQuantity = normalizeQuantity(product.unit, quantity)
    if (validQuantity === null) return

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)
      if (!existingItem) return [...currentItems, { ...product, quantity: validQuantity }]

      return currentItems.map((item) => (
        item.id === product.id
          ? { ...item, quantity: item.quantity + validQuantity }
          : item
      ))
    })
  }

  function updateQuantity(productId, quantity) {
    setItems((currentItems) => currentItems.map((item) => {
      if (item.id !== productId) return item
      const validQuantity = normalizeQuantity(item.unit, quantity)
      return validQuantity === null ? item : { ...item, quantity: validQuantity }
    }))
  }

  function removeItem(productId) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== productId))
  }

  function clearCart() {
    setItems([])
  }

  const totalItems = items.reduce((total, item) => total + item.quantity, 0)
  const totalPrice = items.reduce((total, item) => (
    total + Math.round(item.price * item.quantity)
  ), 0)

  return (
    <CartContext.Provider value={{ items, addItem, updateQuantity, removeItem, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart harus digunakan di dalam CartProvider')
  return context
}
