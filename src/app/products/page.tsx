import Image from 'next/image'
import Link from 'next/link'
import {
  getCategories,
  getProducts,
  getProductsByCategory,
  searchProducts,
} from '../../lib/products-api'
import type { Product } from '../../types/product'
import AddToCartButton from '../../components/storefront/AddToCartButton'
import { getDiscountedPrice } from '../../lib/cart'
import WishlistButton from '../../components/storefront/WishlistButton'

type ProductsPageProps = {
  searchParams: Promise<{
    q?: string
    category?: string
  }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  const query = params.q?.trim() || ''
  const selectedCategory = params.category?.trim() || ''

  const categories = await getCategories()

  let data

  if (query) {
    data = await searchProducts(query)
  } else if (selectedCategory) {
    data = await getProductsByCategory(selectedCategory)
  } else {
    data = await getProducts(24, 0)
  }

  const products = data.products

  return (
    <section className="section-space pt-6 sm:pt-8">
      <div className="container-app">
        <div className="overflow-hidden rounded-[1.5rem] bg-slate-950 px-5 py-8 text-white shadow-[0_24px_60px_rgba(15,23,42,0.14)] sm:rounded-[2rem] sm:px-8 sm:py-10 lg:px-14 lg:py-14">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-8">
            <div>
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:px-4 sm:text-xs">
                Store collection
              </span>
              <h1 className="mt-4 text-3xl font-bold sm:mt-5 sm:text-4xl lg:text-5xl">
                Browse premium products
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                Explore live product data, discover curated categories, and browse a cleaner
                storefront experience designed to feel like a modern commerce website.
              </p>
            </div>

            <div className="rounded-[1.25rem] border border-white/10 bg-white/10 px-5 py-4 backdrop-blur sm:rounded-[1.5rem]">
              <p className="text-sm text-white/70">Products available</p>
              <p className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {products.length}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:mt-8 sm:rounded-[2rem] sm:p-6">
          <form className="grid gap-4 lg:grid-cols-[1fr_240px_auto]">
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="Search products..."
              className="input-ui"
            />

            <select
              name="category"
              defaultValue={selectedCategory}
              className="input-ui"
            >
              <option value="">All categories</option>
              {categories.map((category: string) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <button type="submit" className="btn-primary w-full lg:w-auto">
              Apply Filters
            </button>
          </form>

          {(query || selectedCategory) && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {query ? (
                <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
                  Search: {query}
                </span>
              ) : null}

              {selectedCategory ? (
                <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
                  Category: {selectedCategory}
                </span>
              ) : null}

              <Link
                href="/products"
                className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
              >
                Clear filters
              </Link>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-900">{products.length}</span> products
          </p>

          <div className="flex flex-wrap gap-3">
            {['Best Sellers', 'New Arrivals', 'Trending', 'Popular'].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {products.length === 0 ? (
          <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-white p-8 text-center shadow-sm sm:mt-10 sm:rounded-[2rem] sm:p-10">
            <h2 className="text-2xl font-semibold text-slate-900">No products found</h2>
            <p className="mt-3 text-slate-600">
              Try a different search or remove the selected category filter.
            </p>
            <Link href="/products" className="btn-secondary mt-6 w-full sm:w-auto">
              Reset Products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
            {products.map((product: Product) => {
              const discountedPrice = getDiscountedPrice(
                product.price,
                product.discountPercentage
              )

              return (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-[2rem]"
                >
                  <Link href={`/products/${product.id}`} className="block">
                    <div className="relative overflow-hidden bg-slate-50">
                      <div className="absolute left-3 top-3 z-10 rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-indigo-600 shadow-sm sm:left-4 sm:top-4 sm:text-xs">
                        {product.category}
                      </div>

                      <div className="absolute right-3 top-3 z-10 rounded-full bg-rose-50 px-3 py-1 text-[10px] font-semibold text-rose-600 shadow-sm sm:right-4 sm:top-4 sm:text-xs">
                        -{Math.round(product.discountPercentage)}%
                      </div>

                      <Image
                        src={product.thumbnail}
                        alt={product.title}
                        width={700}
                        height={700}
                        className="h-64 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-72"
                      />
                    </div>
                  </Link>

                  <div className="p-4 sm:p-5">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 sm:text-xs">
                        {product.brand || 'Premium Brand'}
                      </p>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 sm:text-xs">
                        {product.rating} ★
                      </span>
                    </div>

                    <Link href={`/products/${product.id}`} className="block">
                      <h3 className="line-clamp-2 text-lg font-semibold text-slate-900 transition group-hover:text-indigo-600 sm:text-xl">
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

                    <div className="mt-5 flex items-center gap-2 sm:gap-3">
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

                      <WishlistButton
                        item={{
                          id: product.id,
                          title: product.title,
                          price: product.price,
                          discountPercentage: product.discountPercentage,
                          thumbnail: product.thumbnail,
                          stock: product.stock,
                          brand: product.brand,
                          category: product.category,
                        }}
                      />

                      <Link
                        href={`/products/${product.id}`}
                        className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:px-4"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}