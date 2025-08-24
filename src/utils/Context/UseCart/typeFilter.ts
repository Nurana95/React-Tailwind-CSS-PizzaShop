import { createContext } from "react";
import type { ProductsProps } from "../../Types";

export type CartItem = ProductsProps & { quantity: number }

export type CartContextType = {
  items: CartItem[],
  subtotal: number
  total: number
  count: number
  taxFreePercent: number
  taxFreeAmount: number
  discount: number
  error: string
  vouche:number
  addToCart: (product: ProductsProps) => void
  increaseQuantity: (id: string) => void
  decreaseQuantity: (id: string) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  applyPromo: (promoCode: string) => number
}

export const UseCartContext = createContext<CartContextType | undefined>(undefined);
