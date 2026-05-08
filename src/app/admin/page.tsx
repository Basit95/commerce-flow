import Link from 'next/link'
import { getCategories, getProducts } from '../../lib/products-api'
import type { Product } from '../../types/product'

export default async function AdminPage() {
  const productsData = await getProducts(30, 0)
  const categories = await getCategories()

  const products = productsData.products as Product[]

  const lowStockProducts = products.filter((product) => product.stock <= 20)
  const featuredProducts = products.filter((product) => product.rating >= 4.5)

  const averagePrice =
    products.length > 0
      ? Math.round(
          products.reduce((sum, product) => sum + product.price, 0) / products.length
        )
      : 0

  const totalStock = products.reduce((sum, product) => sum + product.stock, 0)

  const topRatedProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)

  const categoryCounts = categories
    .map((category) => ({
      name: category,
      count: products.filter((product) => product.category === category).length,
    }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count)

  const maxCategoryCount = Math.max(...categoryCounts.map((item) => item.count), 1)

  const stockOverview = [
    {
      label: 'Low Stock',
      count: products.filter((product) => product.stock <= 20).length,
      color: 'bg-rose-500',
    },
    {
      label: 'Healthy Stock',
      count: products.filter((product) => product.stock > 20 && product.stock <= 60).length,
      color: 'bg-sky-500',
    },
    {
      label: 'High Stock',
      count: products.filter((product) => product.stock > 60).length,
      color: 'bg-emerald-500',
    },
  ]

  const maxStockCount = Math.max(...stockOverview.map((item) => item.count), 1)

  const topCategories = categoryCounts.slice(0, 4)

  const quickActions = [
    {
      title: 'Open Storefront',
      text: 'Review product presentation and storefront browsing.',
      href: '/products',
    },
    {
      title: 'Inspect Low Stock',
      text: 'Monitor products that may need stock attention.',
      href: '/admin',
    },
    {
      title: 'Review Top Products',
      text: 'Check highest-rated items and category leaders.',
      href: '/admin',
    },
  ]

  return (
    <section className="section-space pt-6 sm:pt-8">
      <div className="container-app">
        <div className="grid gap-6 xl:grid-cols-[280px_1fr] xl:gap-8">
          <aside className="h-fit rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6 xl:sticky xl:top-28">
            <div className="border-b border-slate-200 pb-5">
              <span className="inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
                Admin Panel
              </span>
              <h2 className="mt-4 text-2xl font-bold text-slate-900">
                CommerceFlow
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Manage catalog visibility, stock health, and product insights.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="rounded-[1.25rem] bg-slate-950 px-4 py-3 text-white">
                <p className="text-sm font-semibold">Dashboard Overview</p>
                <p className="mt-1 text-xs text-white/70">
                  Live product and category insights
                </p>
              </div>

              <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">Products</p>
                <p className="mt-1 text-xs text-slate-500">
                  {products.length} products available
                </p>
              </div>

              <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">Categories</p>
                <p className="mt-1 text-xs text-slate-500">
                  {categories.length} category groups
                </p>
              </div>

              <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">Stock Alerts</p>
                <p className="mt-1 text-xs text-slate-500">
                  {lowStockProducts.length} low stock items
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-gradient-to-r from-indigo-50 to-sky-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Quick Action</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Open storefront to review how products appear to customers.
              </p>
              <Link href="/products" className="btn-primary mt-4 w-full sm:w-auto">
                View Storefront
              </Link>
            </div>
          </aside>

          <div className="space-y-6 sm:space-y-8">
            <div className="overflow-hidden rounded-[1.5rem] bg-slate-950 px-5 py-8 text-white shadow-[0_24px_60px_rgba(15,23,42,0.14)] sm:rounded-[2rem] sm:px-8 sm:py-10 lg:px-14 lg:py-14">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-8">
                <div>
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:px-4 sm:text-xs">
                    Admin Dashboard
                  </span>
                  <h1 className="mt-4 text-3xl font-bold sm:mt-5 sm:text-4xl lg:text-5xl">
                    Store insights and product visibility
                  </h1>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                    Monitor catalog data, category spread, stock health, and highly rated
                    products in a cleaner business-style dashboard.
                  </p>
                </div>

                <Link
                  href="/products"
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100 sm:w-auto"
                >
                  View Storefront
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
              <div className="card-ui bg-white p-5 sm:p-6">
                <p className="text-sm text-slate-500">Total Products</p>
                <p className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">{products.length}</p>
                <p className="mt-2 text-sm text-slate-600">Live catalog items loaded from API</p>
              </div>

              <div className="card-ui bg-white p-5 sm:p-6">
                <p className="text-sm text-slate-500">Categories</p>
                <p className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">{categories.length}</p>
                <p className="mt-2 text-sm text-slate-600">Available storefront categories</p>
              </div>

              <div className="card-ui bg-white p-5 sm:p-6">
                <p className="text-sm text-slate-500">Low Stock Items</p>
                <p className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">{lowStockProducts.length}</p>
                <p className="mt-2 text-sm text-slate-600">Products with stock 20 or below</p>
              </div>

              <div className="card-ui bg-white p-5 sm:p-6">
                <p className="text-sm text-slate-500">Average Price</p>
                <p className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">${averagePrice}</p>
                <p className="mt-2 text-sm text-slate-600">Average catalog product price</p>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-3 xl:gap-6">
              {quickActions.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[1.75rem] sm:p-6"
                >
                  <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                  <Link
                    href={item.href}
                    className="mt-5 inline-flex text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                  >
                    Open →
                  </Link>
                </div>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr] xl:gap-8">
              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">Top Rated Products</h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Highest-performing catalog items by rating.
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                    Live API Data
                  </span>
                </div>

                <div className="space-y-4">
                  {topRatedProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-4 rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4 sm:rounded-[1.5rem]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 shadow-sm">
                            {index + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-900">
                              {product.title}
                            </p>
                            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">
                              {product.brand || product.category}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                          {product.rating} ★
                        </p>
                        <p className="mt-2 text-sm font-semibold text-slate-900">
                          ${product.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6 sm:space-y-8">
                <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
                  <h2 className="text-2xl font-semibold text-slate-900">Stock Health</h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Quick inventory risk visibility for lower-stock items.
                  </p>

                  <div className="mt-6 space-y-4">
                    {lowStockProducts.slice(0, 5).map((product) => (
                      <div
                        key={product.id}
                        className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {product.title}
                            </p>
                            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">
                              {product.category}
                            </p>
                          </div>

                          <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
                            Stock: {product.stock}
                          </span>
                        </div>
                      </div>
                    ))}

                    {lowStockProducts.length === 0 ? (
                      <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                        No low stock products found.
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
                  <h2 className="text-2xl font-semibold text-slate-900">Performance Highlights</h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Key quality and coverage indicators across the catalog.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
                      <p className="text-sm text-slate-500">Featured-level Products</p>
                      <p className="mt-2 text-3xl font-black text-slate-900">
                        {featuredProducts.length}
                      </p>
                      <p className="mt-2 text-sm text-slate-600">Rated 4.5 and above</p>
                    </div>

                    <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
                      <p className="text-sm text-slate-500">Total Stock Units</p>
                      <p className="mt-2 text-3xl font-black text-slate-900">
                        {totalStock}
                      </p>
                      <p className="mt-2 text-sm text-slate-600">Combined inventory units</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2 xl:gap-8">
              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-slate-900">Category Distribution</h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Products grouped by category for quick catalog coverage analysis.
                  </p>
                </div>

                <div className="space-y-4">
                  {categoryCounts.map((item) => (
                    <div key={item.name}>
                      <div className="mb-2 flex items-center justify-between gap-4">
                        <p className="text-sm font-medium capitalize text-slate-700">
                          {item.name.replace(/-/g, ' ')}
                        </p>
                        <p className="text-sm font-semibold text-slate-900">{item.count}</p>
                      </div>

                      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500"
                          style={{
                            width: `${(item.count / maxCategoryCount) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-slate-900">Stock Distribution</h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Overview of low, healthy, and high stock product counts.
                  </p>
                </div>

                <div className="space-y-5">
                  {stockOverview.map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between gap-4">
                        <p className="text-sm font-medium text-slate-700">{item.label}</p>
                        <p className="text-sm font-semibold text-slate-900">{item.count}</p>
                      </div>

                      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{
                            width: `${(item.count / maxStockCount) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {stockOverview.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4 text-center"
                    >
                      <div className={`mx-auto mb-3 h-3 w-10 rounded-full ${item.color}`} />
                      <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                      <p className="mt-1 text-sm text-slate-600">{item.count} products</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
              {topCategories.map((item, index) => (
                <div
                  key={item.name}
                  className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[1.75rem] sm:p-6"
                >
                  <p className="text-sm text-slate-500">Top Category #{index + 1}</p>
                  <h3 className="mt-3 text-2xl font-semibold capitalize text-slate-900">
                    {item.name.replace(/-/g, ' ')}
                  </h3>
                  <p className="mt-2 text-3xl font-black text-slate-900">{item.count}</p>
                  <p className="mt-2 text-sm text-slate-600">Products in this category</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}