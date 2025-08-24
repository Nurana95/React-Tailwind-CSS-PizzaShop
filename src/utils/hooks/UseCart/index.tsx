'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { UseCartContext, type CartItem } from '../../Context/UseCart/typeFilter'
import type { ProductsProps } from '../../Types'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [discount, setDiscount] = useState(0)
  const [error, setError] = useState('')
const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('cart_items')
    console.log('Загружаю из localStorage:', stored)

    if (stored) {
      setItems(JSON.parse(stored))
    }
    setIsLoaded(true)

  }, [])

  useEffect(() => {
  if (isLoaded) {
    localStorage.setItem('cart_items', JSON.stringify(items))
  }
}, [items, isLoaded])

  const addToCart = (product: ProductsProps) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.id === product.id)
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  const increaseQuantity = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const decreaseQuantity = (id: string) => {
    setItems((prev) =>
      prev.flatMap((item) =>
        item.id === id
          ? item.quantity === 1
            ? []
            : [{ ...item, quantity: item.quantity - 1 }]
          : [item]
      )
    )
  }

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const clearCart = () => setItems([])

  const subtotal = items.reduce((sum, item) => {
    const price = Number(item.price ?? item.price)
    return sum + price * item.quantity
  }, 0)

  // Voucher Total code
  const taxFreePercent = 10
  const taxFreeAmount = Math.ceil((subtotal * taxFreePercent) / 100)

  // Промокоды
  type Promo = {
  
    code: string
    discount: number
  }

  const validPromoCodes: Promo[] = [
    { code: 'SALE10', discount: 10 },
    { code: 'FREETOEAT', discount: 20 },
  ]

  const applyPromo = (promoCode: string) => {
    const promo = validPromoCodes.find(
      (p) => p.code.toLowerCase() === promoCode.trim().toLowerCase()
    )

    if (promo) {
      setDiscount(promo.discount)
      setError('')
      return promo.discount
    } else {
      setDiscount(0)
      setError('Неверный промокод')
      return 0
    }
  }
  const vouche = Math.ceil((subtotal * discount) / 100)
  const total = subtotal - taxFreeAmount - vouche

  return (
    <UseCartContext.Provider
      value={{
        count, vouche,
        items,
        applyPromo,
        discount,
        error,
        subtotal,
        taxFreeAmount,
        taxFreePercent,
        total,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </UseCartContext.Provider>
  )
}
