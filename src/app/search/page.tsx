'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { getProducts, searchProducts } from '../../lib/products-api'
import { getDiscountedPrice } from '../../lib/cart'
import type { Product } from '../../types/product'
import AddToCartButton from '../../components/storefront/AddToCartButton'

const PAGE_SIZE = 8

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('q') || ''
    const pageFromUrl = Number(params.get('page') || '1')

    setQuery(q)
    setSubmittedQuery(q)
    setCurrentPage(pageFromUrl > 0 ? pageFromUrl : 1)

    if (q) {
      handleSearch(q, pageFromUrl > 0 ? pageFromUrl : 1, false)
    } else {
      loadAllProducts(pageFromUrl > 0 ? pageFromUrl : 1, false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function updateUrl(nextQuery: string, page: number) {
    const params = new URLSearchParams()

    if (nextQuery.trim()) {
      params.set('q', nextQuery.trim())
    }

    params.set('page', String(page))

    const finalUrl = `/search?${params.toString()}`
    window.history.replaceState({}, '', finalUrl)
  }

  async function loadAllProducts(page = 1, shouldUpdateUrl = true) {
    try {
      setLoading(true)
      const skip = (page - 1) * PAGE_SIZE
      const data = await getProducts(PAGE_SIZE, skip)
      setProducts(data.products)
      setSubmittedQuery('')
      setCurrentPage(page)

      if (shouldUpdateUrl) {
        updateUrl('', page)
      }
    } catch (error) {
      console.error('LOAD_ALL_PRODUCTS_ERROR', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch(searchValue?: string, page = 1, shouldUpdateUrl = true) {
    const finalQuery = (searchValue ?? query).trim()

    if (!finalQuery) {
      loadAllProducts(1, true)
      return
    }

    try {
      setLoading(true)
      const data = await searchProducts(finalQuery)

      const start = (page - 1) * PAGE_SIZE
      const end = start + PAGE_SIZE

      setProducts(data.products.slice(start, end))
      setSubmittedQuery(finalQuery)
      setCurrentPage(page)

      if (shouldUpdateUrl) {
        updateUrl(finalQuery, page)
      }
    } catch (error) {
      console.error('SEARCH_ERROR', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    handleSearch(query, 1, true)
  }

  function handleClear() {
    setQuery('')
    setSubmittedQuery('')
    setCurrentPage(1)
    loadAllProducts(1, true)
  }

  function handleNextPage() {
    const nextPage = currentPage + 1

    if (submittedQuery) {
      handleSearch(submittedQuery, nextPage, true)
    } else {
      loadAllProducts(nextPage, true)
    }
  }

  function handlePrevPage() {
    const prevPage = Math.max(1, currentPage - 1)

    if (submittedQuery) {
      handleSearch(submittedQuery, prevPage, true)
    } else {
      loadAllProducts(prevPage, true)
    }
  }

  const headingText = useMemo(() => {
    if (submittedQuery) {
      return `Showing results for "${submittedQuery}"`
    }
    return 'Showing all products'
  }, [submittedQuery])

  return (
    <section className="section-space pt-8">
      <div className="container-app">
        <div className="mb-10">
          <span className="badge-ui">Search Store</span>
          <h1 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
            Find products instantly
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Search across the storefront and discover products by keyword, category, or brand.
          </p>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for products..."
              className="input-ui"
            />

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="btn-secondary"
            >
              Clear
            </button>
          </form>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            <span className="font-semibold text-slate-900">{headingText}</span>
          </p>
          <p className="text-sm text-slate-500">Page {currentPage}</p>
        </div>

        {loading ? (
          <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Loading...</h2>
            <p className="mt-3 text-slate-600">
              Please wait while we fetch products.
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">
              No products found
            </h2>
            <p className="mt-3 text-slate-600">
              Try another keyword to explore more items.
            </p>
            <Link href="/products" className="btn-secondary mt-6">
              Browse All Products
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {products.map((product: Product) => {
                const discountedPrice = getDiscountedPrice(
                  product.price,
                  product.discountPercentage
                )

                return (
                  <article
                    key={product.id}
                    className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <Link href={`/products/${product.id}`} className="block">
                      <div className="relative overflow-hidden bg-slate-50">
                        <div className="absolute left-4 top-4 z-10 rounded-full bg-white px-3 py-1 text-xs font-semibold text-indigo-600 shadow-sm">
                          {product.category}
                        </div>

                        <Image
                          src={product.thumbnail}
                          alt={product.title}
                          width={700}
                          height={700}
                          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    </Link>

                    <div className="p-5">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                          {product.brand || 'Premium Brand'}
                        </p>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                          {product.rating} ★
                        </span>
                      </div>

                      <Link href={`/products/${product.id}`} className="block">
                        <h3 className="line-clamp-2 text-xl font-semibold text-slate-900 transition group-hover:text-indigo-600">
                          {product.title}
                        </h3>
                      </Link>

                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                        {product.description}
                      </p>

                      <div className="mt-5 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-2xl font-bold text-slate-900">
                            ${discountedPrice}
                          </p>
                          <p className="text-sm text-slate-400 line-through">
                            ${product.price}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-slate-500">Stock</p>
                          <p className="text-sm font-semibold text-slate-900">
                            {product.stock}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex gap-3">
                        <AddToCartButton
                          item={{
                            id: product.id,
                            title: product.title,
                            price: product.price,
                            discountPercentage: product.discountPercentage,
                            thumbnail: product.thumbnail,
                            quantity: 1,
                            stock: product.stock,
                            brand: product.brand,
                          }}
                          className="btn-primary w-full"
                        />

                        <Link
                          href={`/products/${product.id}`}
                          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrevPage}
                disabled={currentPage === 1 || loading}
                className="btn-secondary"
              >
                Previous
              </button>

              <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                Page {currentPage}
              </span>

              <button
                type="button"
                onClick={handleNextPage}
                disabled={loading || products.length < PAGE_SIZE}
                className="btn-secondary"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}