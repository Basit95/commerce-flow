'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { searchProducts } from '../../lib/products-api'
import { getDiscountedPrice } from '../../lib/cart'
import type { Product } from '../../types/product'

export default function NavbarSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (!query.trim()) {
      setResults([])
      setLoading(false)
      return
    }

    debounceRef.current = setTimeout(async () => {
      try {
        setLoading(true)
        const data = await searchProducts(query.trim())
        setResults(data.products.slice(0, 6))
        setOpen(true)
      } catch (error) {
        console.error('NAVBAR_SEARCH_ERROR', error)
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 350)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query])

  function handleClear() {
    setQuery('')
    setResults([])
    setOpen(false)
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-[320px] xl:max-w-[360px]">
      <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <Search size={18} className="shrink-0 text-slate-400" />

        <input
          type="text"
          value={query}
          onFocus={() => {
            if (query.trim() && results.length > 0) setOpen(true)
          }}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />

        {query ? (
          <button
            type="button"
            onClick={handleClear}
            className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X size={14} />
          </button>
        ) : null}
      </div>

      {open && query.trim() ? (
        <div className="absolute left-0 right-0 top-[calc(100%+12px)] z-[80] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.14)]">
          <div className="border-b border-slate-100 px-5 py-4">
            <p className="text-sm font-semibold text-slate-900">Search results</p>
            <p className="mt-1 text-xs text-slate-500">
              {loading ? 'Searching...' : `Results for "${query}"`}
            </p>
          </div>

          {loading ? (
            <div className="px-5 py-6 text-sm text-slate-500">Loading...</div>
          ) : results.length === 0 ? (
            <div className="px-5 py-6 text-sm text-slate-500">
              No matching products found.
            </div>
          ) : (
            <div className="max-h-[420px] overflow-y-auto">
              {results.map((product) => {
                const discountedPrice = getDiscountedPrice(
                  product.price,
                  product.discountPercentage
                )

                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 border-b border-slate-100 px-5 py-4 transition hover:bg-slate-50"
                  >
                    <div className="overflow-hidden rounded-xl bg-slate-50">
                      <Image
                        src={product.thumbnail}
                        alt={product.title}
                        width={72}
                        height={72}
                        className="h-[72px] w-[72px] object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {product.title}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">
                        {product.brand || product.category}
                      </p>
                      <p className="mt-2 text-sm font-bold text-slate-900">
                        ${discountedPrice}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}

          <div className="border-t border-slate-100 p-4">
            <Link
              href={`/search?q=${encodeURIComponent(query.trim())}`}
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.01]"
            >
              View all results
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  )
}