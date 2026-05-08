import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BadgeCheck, RefreshCcw, ShieldCheck, Truck } from 'lucide-react'
import { getProductById } from '../../../lib/products-api'
import AddToCartButton from '../../../components/storefront/AddToCartButton'
import { getDiscountedPrice } from '../../../lib/cart'
import WishlistButton from '../../../components/storefront/WishlistButton'

type ProductDetailPageProps = {
  params: Promise<{
    id: string
  }>
}

const highlights = [
  {
    title: 'Free Shipping',
    text: 'Available on selected premium orders',
    icon: Truck,
  },
  {
    title: 'Secure Payment',
    text: 'Protected checkout experience',
    icon: ShieldCheck,
  },
  {
    title: 'Easy Returns',
    text: 'Customer-friendly return process',
    icon: RefreshCcw,
  },
  {
    title: 'Verified Quality',
    text: 'Curated storefront-ready presentation',
    icon: BadgeCheck,
  },
]

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params
  const productId = Number(id)

  if (Number.isNaN(productId)) {
    notFound()
  }

  let product

  try {
    product = await getProductById(productId)
  } catch {
    notFound()
  }

  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage
  )

  return (
    <section className="section-space pt-6 sm:pt-8">
      <div className="container-app">
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/products"
            className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
          >
            ← Back to Products
          </Link>

          <span className="w-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
            {product.category}
          </span>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr] xl:gap-10">
          <div>
            <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-3 shadow-sm sm:rounded-[2rem] sm:p-4">
              <div className="overflow-hidden rounded-[1.25rem] bg-slate-50 sm:rounded-[1.5rem]">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  width={900}
                  height={900}
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                />
              </div>

              {product.images?.length > 1 ? (
                <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
                  {product.images.slice(0, 4).map((image: string) => (
                    <div
                      key={image}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 sm:rounded-2xl"
                    >
                      <Image
                        src={image}
                        alt={product.title}
                        width={300}
                        height={300}
                        className="h-20 w-full object-cover sm:h-24"
                      />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col">
            <span className="badge-ui w-fit">{product.category}</span>

            <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:mt-5 sm:text-4xl lg:text-5xl">
              {product.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 sm:text-sm">
                {product.brand || 'Premium Brand'}
              </p>

              <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-600">
                {product.rating} ★ rating
              </span>

              <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-600">
                Stock: {product.stock}
              </span>
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:mt-7 sm:rounded-[1.75rem] sm:p-6">
              <div className="flex flex-wrap items-end gap-3 sm:gap-4">
                <p className="text-3xl font-black text-slate-900 sm:text-4xl">
                  ${discountedPrice}
                </p>
                <p className="text-lg text-slate-400 line-through sm:text-xl">
                  ${product.price}
                </p>
                <span className="rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-600">
                  {product.discountPercentage}% OFF
                </span>
              </div>

              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {product.description}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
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
                  className="btn-primary w-full sm:w-auto"
                />

                <div className="flex gap-3 sm:gap-4">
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
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-rose-200 hover:text-rose-600"
                  />

                  <Link href="/cart" className="btn-secondary w-full sm:w-auto">
                    Go to Cart
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2">
              {highlights.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="rounded-[1.25rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[1.5rem]"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-gradient-to-r from-slate-50 to-white p-5 shadow-sm sm:mt-8 sm:rounded-[1.75rem] sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">
                Why this product stands out
              </p>
              <h3 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                Clean presentation with premium storefront feel
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                This page is structured like a modern ecommerce product experience with
                focused imagery, product clarity, and purchase-first hierarchy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}