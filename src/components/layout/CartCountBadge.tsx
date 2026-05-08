'use client'

import { useEffect, useState } from 'react'
import { getCart } from '../../lib/cart'

export default function CartCountBadge() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    function updateCartCount() {
      const cart = getCart()
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
      setCount(totalItems)
    }

    updateCartCount()

    window.addEventListener('storage', updateCartCount)
    window.addEventListener('cart-updated', updateCartCount)

    return () => {
      window.removeEventListener('storage', updateCartCount)
      window.removeEventListener('cart-updated', updateCartCount)
    }
  }, [])

  if (count <= 0) return null

  return (
    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-sm">
      {count}
    </span>
  )
}