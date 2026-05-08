'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { clearCart, getCart, getDiscountedPrice } from '../../lib/cart'
import type { CartItem } from '../../types/cart'

export default function CheckoutPage() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  })

  useEffect(() => {
    setCartItems(getCart())
  }, [])

  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      const discountedPrice = getDiscountedPrice(item.price, item.discountPercentage)
      return total + discountedPrice * item.quantity
    }, 0)
  }, [cartItems])

  const totalItems = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0)
  }, [cartItems])

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (cartItems.length === 0) return

    const { fullName, email, phone, address, city, postalCode } = formData

    if (!fullName || !email || !phone || !address || !city || !postalCode) {
      alert('Please fill all required fields.')
      return
    }

    setLoading(true)

    setTimeout(() => {
      clearCart()
      const orderId = `CF-${Date.now()}`
      router.push(
        `/success?orderId=${encodeURIComponent(orderId)}&items=${totalItems}&amount=${subtotal}`
      )
    }, 900)
  }

  if (cartItems.length === 0) {
    return (
      <section className="section-space pt-6 sm:pt-8">
        <div className="container-app">
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-8 text-center shadow-sm sm:rounded-[2rem] sm:p-10">
            <h1 className="text-3xl font-bold text-slate-900">No items to checkout</h1>
            <p className="mt-3 text-slate-600">
              Your cart is empty. Add products before proceeding to checkout.
            </p>
            <Link href="/products" className="btn-primary mt-6 w-full sm:w-auto">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-space pt-6 sm:pt-8">
      <div className="container-app">
        <div className="mb-8 sm:mb-10">
          <span className="badge-ui">Checkout</span>
          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            Complete your order
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Enter your delivery details and review your order summary before placing the order.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_380px] xl:gap-8">
          <form
            onSubmit={handleSubmit}
            className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6"
          >
            <h2 className="text-2xl font-semibold text-slate-900">Shipping Details</h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="input-ui"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-ui"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Phone
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input-ui"
                  placeholder="+1 234 567 890"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="input-ui"
                  placeholder="New York"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="input-ui min-h-[120px]"
                  placeholder="Street address, apartment, etc."
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Postal Code
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="input-ui"
                  placeholder="10001"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <button
                type="submit"
                className="btn-primary w-full sm:w-auto"
                disabled={loading}
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>

              <Link href="/cart" className="btn-secondary w-full sm:w-auto">
                Back to Cart
              </Link>
            </div>
          </form>

          <aside className="h-fit rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
            <h2 className="text-2xl font-semibold text-slate-900">Order Summary</h2>

            <div className="mt-6 space-y-4">
              {cartItems.map((item) => {
                const discountedPrice = getDiscountedPrice(item.price, item.discountPercentage)

                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-[1rem] border border-slate-100 bg-slate-50 p-3 sm:gap-4 sm:rounded-2xl"
                  >
                    <div className="overflow-hidden rounded-xl bg-white">
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        width={90}
                        height={90}
                        className="h-16 w-16 object-cover sm:h-20 sm:w-20"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Qty: {item.quantity}
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900">
                        ${discountedPrice * item.quantity}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="flex items-center justify-between text-lg font-bold text-slate-900">
                <span>Total</span>
                <span>${subtotal}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}