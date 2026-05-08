'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import AddToCartButton from '../../components/storefront/AddToCartButton'
import { getDiscountedPrice } from '../../lib/cart'
import { clearWishlist, getWishlist, removeFromWishlist } from '../../lib/wishlist'
import type { WishlistItem } from '../../types/wishlist'

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])

  useEffect(() => {
    setWishlistItems(getWishlist())

    function syncWishlist() {
      setWishlistItems(getWishlist())
    }

    window.addEventListener('wishlist-updated', syncWishlist)
    window.addEventListener('storage', syncWishlist)

    return () => {
      window.removeEventListener('wishlist-updated', syncWishlist)
      window.removeEventListener('storage', syncWishlist)
    }
  }, [])

  function handleRemove(id: number) {
    removeFromWishlist(id)
    setWishlistItems(getWishlist())
  }

  function handleClearWishlist() {
    clearWishlist()
    setWishlistItems([])
  }

  const totalWishlistValue = useMemo(() => {
    return wishlistItems.reduce((total, item) => {
      return total + getDiscountedPrice(item.price, item.discountPercentage)
    }, 0)
  }, [wishlistItems])

  return (
    <section className="section-space pt-6 sm:pt-8">
      <div className="container-app">
        <div className="mb-8 sm:mb-10">
          <span className="badge-ui">Wishlist</span>
          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            Your favorite products
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Save products you like, revisit them later, and move them into your cart whenever you are ready.
          </p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-8 text-center shadow-sm sm:rounded-[2rem] sm:p-10">
            <h2 className="text-2xl font-semibold text-slate-900">Your wishlist is empty</h2>
            <p className="mt-3 text-slate-600">
              Tap the heart icon on products to save them here.
            </p>
            <Link href="/products" className="btn-primary mt-6 w-full sm:w-auto">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[1fr_340px] xl:gap-8">
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
              {wishlistItems.map((item) => {
                const discountedPrice = getDiscountedPrice(
                  item.price,
                  item.discountPercentage
                )

                return (
                  <article
                    key={item.id}
                    className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-[2rem]"
                  >
                    <Link href={`/products/${item.id}`} className="block">
                      <div className="relative overflow-hidden bg-slate-50">
                        <div className="absolute left-3 top-3 z-10 rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-indigo-600 shadow-sm sm:left-4 sm:top-4 sm:text-xs">
                          {item.category}
                        </div>

                        <Image
                          src={item.thumbnail}
                          alt={item.title}
                          width={700}
                          height={700}
                          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-72"
                        />
                      </div>
                    </Link>

                    <div className="p-4 sm:p-5">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 sm:text-xs">
                          {item.brand || 'Premium Brand'}
                        </p>
                        <span className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 sm:text-xs">
                          Saved
                        </span>
                      </div>

                      <Link href={`/products/${item.id}`} className="block">
                        <h3 className="line-clamp-2 text-lg font-semibold text-slate-900 transition group-hover:text-indigo-600 sm:text-xl">
                          {item.title}
                        </h3>
                      </Link>

                      <div className="mt-5 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-2xl font-bold text-slate-900">
                            ${discountedPrice}
                          </p>
                          <p className="text-sm text-slate-400 line-through">
                            ${item.price}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-slate-500">Stock</p>
                          <p className="text-sm font-semibold text-slate-900">
                            {item.stock}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex gap-2 sm:gap-3">
                        <AddToCartButton
                          item={{
                            id: item.id,
                            title: item.title,
                            price: item.price,
                            discountPercentage: item.discountPercentage,
                            thumbnail: item.thumbnail,
                            quantity: 1,
                            stock: item.stock,
                            brand: item.brand,
                          }}
                          className="btn-primary w-full"
                        />

                        <button
                          type="button"
                          onClick={() => handleRemove(item.id)}
                          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:px-4"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <aside className="h-fit rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
              <h2 className="text-2xl font-semibold text-slate-900">Wishlist Summary</h2>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Saved Items</span>
                  <span>{wishlistItems.length}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Estimated Value</span>
                  <span>${totalWishlistValue}</span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-lg font-bold text-slate-900">
                  <span>Wishlist Total</span>
                  <span>${totalWishlistValue}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:gap-4">
                <Link href="/products" className="btn-primary w-full">
                  Continue Shopping
                </Link>

                <button
                  type="button"
                  onClick={handleClearWishlist}
                  className="btn-secondary w-full"
                >
                  Clear Wishlist
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  )
}