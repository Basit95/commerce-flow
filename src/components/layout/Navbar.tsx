import Link from 'next/link'
import { Search, Heart, ShoppingBag, User } from 'lucide-react'
import CartCountBadge from './CartCountBadge'
import WishlistCountBadge from './WishlistCountBadge'
import NavbarSearch from './NavbarSearch'
import MobileMenu from './MobileMenu'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/products' },
  { label: 'New Arrivals', href: '/products' },
  { label: 'Best Sellers', href: '/products' },
  { label: 'Deals', href: '/products' },
  { label: 'About', href: '/' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-[200] border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="container-app">
        <div className="flex min-h-[76px] items-center justify-between gap-3 py-3 sm:min-h-[84px] sm:gap-4 sm:py-4">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-500 to-sky-400 text-base font-bold text-white shadow-md sm:h-12 sm:w-12 sm:text-lg">
              C
            </div>

            <div className="min-w-0 leading-tight">
              <p className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Commerce<span className="text-indigo-600">Flow</span>
              </p>
              <p className="line-clamp-1 text-[11px] text-slate-500 sm:text-xs">
                Modern ecommerce storefront
              </p>
            </div>
          </Link>

          <div className="hidden lg:block lg:w-[260px] xl:w-[320px]">
            <NavbarSearch />
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <Link
                href="/search"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 sm:h-11 sm:w-11 lg:hidden"
              >
                <Search size={18} />
              </Link>

              <Link
                href="/wishlist"
                className="relative hidden h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-rose-200 hover:text-rose-600 lg:inline-flex"
              >
                <Heart size={18} />
                <WishlistCountBadge />
              </Link>

              <button
                type="button"
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 lg:inline-flex"
              >
                <User size={18} />
              </button>

              <Link
                href="/cart"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 sm:h-11 sm:w-11"
              >
                <ShoppingBag size={18} />
                <CartCountBadge />
              </Link>

              <Link
                href="/products"
                className="hidden xl:inline-flex rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600"
              >
                Shop Now
              </Link>

              <Link
                href="/products"
                className="hidden xl:inline-flex rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02]"
              >
                Explore Collection
              </Link>
            </div>

            <MobileMenu />
          </div>
        </div>

        <div className="hidden xl:block">
          <div className="border-t border-slate-200">
            <nav className="flex min-h-[56px] items-center justify-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-slate-700 transition hover:text-indigo-600"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}