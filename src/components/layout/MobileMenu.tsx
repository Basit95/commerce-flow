'use client'

import Link from 'next/link'
import { Menu, X, Heart, User, Search, ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'
import CartCountBadge from './CartCountBadge'
import WishlistCountBadge from './WishlistCountBadge'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/products' },
  { label: 'New Arrivals', href: '/products' },
  { label: 'Best Sellers', href: '/products' },
  { label: 'Deals', href: '/products' },
  { label: 'About', href: '/' },
]

export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  function closeMenu() {
    setOpen(false)
  }

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 sm:h-11 sm:w-11 xl:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[99999] xl:hidden">
          <div
            className="absolute inset-0 bg-black/45"
            onClick={closeMenu}
          />

          <aside className="absolute right-0 top-0 h-screen w-[88%] max-w-[360px] overflow-hidden border-l border-slate-200 bg-white shadow-2xl">
            <div className="flex h-full flex-col bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
                <div className="min-w-0">
                  <p className="truncate text-lg font-bold text-slate-900">
                    Commerce<span className="text-indigo-600">Flow</span>
                  </p>
                  <p className="text-xs text-slate-500">Mobile Menu</p>
                </div>

                <button
                  type="button"
                  onClick={closeMenu}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto bg-white px-5 py-5">
                <div className="mb-5 bg-white">
                  <form
                    action="/search"
                    method="get"
                    className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3"
                  >
                    <Search size={18} className="shrink-0 text-slate-400" />
                    <input
                      type="text"
                      name="q"
                      placeholder="Search products..."
                      className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                    />
                  </form>
                </div>

                <nav className="space-y-2 bg-white">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={closeMenu}
                      className="block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-200 hover:text-indigo-600"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 grid grid-cols-3 gap-3 bg-white">
                  <Link
                    href="/wishlist"
                    onClick={closeMenu}
                    className="relative flex min-h-[88px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-4 text-slate-700 shadow-sm"
                  >
                    <Heart size={18} />
                    <WishlistCountBadge />
                    <span className="mt-2 text-xs font-medium">Wishlist</span>
                  </Link>

                  <Link
                    href="/cart"
                    onClick={closeMenu}
                    className="relative flex min-h-[88px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-4 text-slate-700 shadow-sm"
                  >
                    <ShoppingBag size={18} />
                    <CartCountBadge />
                    <span className="mt-2 text-xs font-medium">Cart</span>
                  </Link>

                  <button
                    type="button"
                    className="flex min-h-[88px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-4 text-slate-700 shadow-sm"
                  >
                    <User size={18} />
                    <span className="mt-2 text-xs font-medium">Account</span>
                  </button>
                </div>

                <div className="mt-6 flex flex-col gap-3 bg-white pb-6">
                  <Link
                    href="/products"
                    onClick={closeMenu}
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm"
                  >
                    Shop Now
                  </Link>

                  <Link
                    href="/products"
                    onClick={closeMenu}
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-md"
                  >
                    Explore Collection
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  )
}