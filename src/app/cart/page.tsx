'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import {
  clearCart,
  getCart,
  getDiscountedPrice,
  removeFromCart,
  updateCartItemQuantity,
} from '../../lib/cart'
import type { CartItem } from '../../types/cart'

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  useEffect(() => {
    setCartItems(getCart())
  }, [])

  function handleIncrease(item: CartItem) {
    const nextQuantity = Math.min(item.quantity + 1, item.stock)
    updateCartItemQuantity(item.id, nextQuantity)
    setCartItems(getCart())
  }

  function handleDecrease(item: CartItem) {
    const nextQuantity = item.quantity - 1
    updateCartItemQuantity(item.id, nextQuantity)
    setCartItems(getCart())
  }

  function handleRemove(id: number) {
    removeFromCart(id)
    setCartItems(getCart())
  }

  function handleClearCart() {
    clearCart()
    setCartItems([])
  }

  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      const discountedPrice = getDiscountedPrice(item.price, item.discountPercentage)
      return total + discountedPrice * item.quantity
    }, 0)
  }, [cartItems])

  return (
    <section className="section-space pt-6 sm:pt-8">
      <div className="container-app">
        <div className="mb-8 sm:mb-10">
          <span className="badge-ui">Shopping Cart</span>
          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            Review your cart
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Manage selected items, update quantity, and review your order summary before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-8 text-center shadow-sm sm:rounded-[2rem] sm:p-10">
            <h2 className="text-2xl font-semibold text-slate-900">Your cart is empty</h2>
            <p className="mt-3 text-slate-600">
              Add some products from the store to continue your shopping journey.
            </p>
            <Link href="/products" className="btn-primary mt-6 w-full sm:w-auto">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[1fr_360px] xl:gap-8">
            <div className="space-y-5">
              {cartItems.map((item) => {
                const discountedPrice = getDiscountedPrice(item.price, item.discountPercentage)

                return (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm sm:rounded-[2rem] sm:p-5"
                  >
                    <div className="grid gap-4 sm:grid-cols-[140px_1fr] sm:gap-5">
                      <div className="overflow-hidden rounded-[1.25rem] bg-slate-50 sm:rounded-[1.5rem]">
                        <Image
                          src={item.thumbnail}
                          alt={item.title}
                          width={400}
                          height={400}
                          className="h-40 w-full object-cover sm:h-36"
                        />
                      </div>

                      <div className="flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                                {item.brand || 'Premium Brand'}
                              </p>
                              <h3 className="mt-2 text-xl font-semibold text-slate-900 sm:text-2xl">
                                {item.title}
                              </h3>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleRemove(item.id)}
                              className="w-fit text-sm font-semibold text-rose-600 transition hover:text-rose-700"
                            >
                              Remove
                            </button>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">
                            <p className="text-2xl font-bold text-slate-900">
                              ${discountedPrice}
                            </p>
                            <p className="text-sm text-slate-400 line-through">
                              ${item.price}
                            </p>
                            <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-600">
                              Stock: {item.stock}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleDecrease(item)}
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-lg font-semibold text-slate-700 transition hover:bg-slate-100"
                            >
                              -
                            </button>

                            <div className="min-w-10 text-center text-base font-semibold text-slate-900">
                              {item.quantity}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleIncrease(item)}
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-lg font-semibold text-slate-700 transition hover:bg-slate-100"
                            >
                              +
                            </button>
                          </div>

                          <p className="text-lg font-bold text-slate-900 sm:text-xl">
                            ${discountedPrice * item.quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <aside className="h-fit rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
              <h2 className="text-2xl font-semibold text-slate-900">Order Summary</h2>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Items</span>
                  <span>{cartItems.length}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Estimated Shipping</span>
                  <span>Free</span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-lg font-bold text-slate-900">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:gap-4">
                <Link href="/checkout" className="btn-primary w-full">
                  Proceed to Checkout
                </Link>

                <button
                  type="button"
                  onClick={handleClearCart}
                  className="btn-secondary w-full"
                >
                  Clear Cart
                </button>

                <Link
                  href="/products"
                  className="text-center text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  )
}