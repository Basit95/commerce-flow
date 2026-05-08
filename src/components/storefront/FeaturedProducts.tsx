import Image from 'next/image'
import Link from 'next/link'
import { getProducts } from '../../lib/products-api'
import type { Product } from '../../types/product'
import AddToCartButton from './AddToCartButton'
import { getDiscountedPrice } from '../../lib/cart'
import WishlistButton from './WishlistButton'

export default async function FeaturedProducts() {
  const data = await getProducts(8, 0)
  const products = data.products

  return (
    <section className="section-space pt-4">
      <div className="container-app">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="badge-ui">Best sellers</span>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              Fresh picks from the latest collection
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Explore real product data presented in a more premium storefront style.
            </p>
          </div>

          <Link href="/products" className="btn-secondary">
            View All Products
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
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

                    <div className="absolute right-4 top-4 z-10 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600 shadow-sm">
                      -{Math.round(product.discountPercentage)}%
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

                  <div className='mt-5 flex gap-3'>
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
                      className='btn-primary w-full'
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
      </div>
    </section>
  )
}