import Link from 'next/link'
import FeaturedProducts from '../components/storefront/FeaturedProducts'
import { BadgeCheck, CreditCard, RefreshCcw, ShieldCheck } from 'lucide-react'

const trustItems = [
  {
    title: 'Free Shipping',
    text: 'Fast delivery on selected orders',
  },
  {
    title: 'Secure Payments',
    text: 'Protected checkout and safe orders',
  },
  {
    title: 'Easy Returns',
    text: 'Customer-friendly return process',
  },
  {
    title: 'Flexible Checkout',
    text: 'Smooth payment-ready shopping flow',
  },
]

const categoryCards = [
  {
    title: 'Fashion Collection',
    text: 'Statement outfits, premium essentials, and seasonal edits.',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Beauty Picks',
    text: 'Skincare, self-care, and curated beauty shelf favorites.',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Home Living',
    text: 'Comfort-first lifestyle pieces for modern spaces.',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  },
]

const benefits = [
  {
    title: 'Elegant storefront design',
    text: 'Built to feel like a real premium e-commerce brand.',
  },
  {
    title: 'Category-first browsing',
    text: 'Structured sections help users discover products naturally.',
  },
  {
    title: 'Admin-ready architecture',
    text: 'Designed to grow into a complete commerce workflow.',
  },
  {
    title: 'Portfolio-grade frontend',
    text: 'Clean spacing, hierarchy, and strong visual presentation.',
  },
]

const promoBlocks = [
  {
    title: 'Weekend Sale',
    text: 'Save up to 30% on selected collections and trending picks.',
    tag: 'Limited Time',
    tone: 'from-rose-50 to-orange-50',
  },
  {
    title: 'New Tech Drop',
    text: 'Discover gadgets and daily-use electronics with a premium presentation.',
    tag: 'Just Arrived',
    tone: 'from-sky-50 to-cyan-50',
  },
]

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <section className="section-space pt-4 sm:pt-6">
        <div className="container-app">
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-5 py-8 text-white shadow-[0_30px_80px_rgba(15,23,42,0.18)] sm:rounded-[2rem] sm:px-8 sm:py-10 lg:min-h-[620px] lg:px-14 lg:py-14">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.18),transparent_28%)]" />

              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:px-4 sm:text-xs">
                  New Season Drop
                </span>

                <h1 className="mt-5 text-4xl font-black leading-tight sm:mt-6 sm:text-5xl lg:text-6xl xl:text-7xl">
                  Wear the
                  <span className="block text-cyan-300">next trend</span>
                  before it’s gone.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-7 text-white/80 sm:mt-6 sm:text-lg sm:leading-8">
                  Discover fashion, beauty, electronics, and lifestyle picks in a storefront
                  designed to feel like a real premium commerce brand.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
                  <Link
                    href="/products"
                    className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100 sm:w-auto"
                  >
                    Shop Collection
                  </Link>

                  <Link
                    href="/products"
                    className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20 sm:w-auto"
                  >
                    Explore New Arrivals
                  </Link>
                </div>

                <div className="mt-8 grid max-w-xl gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4">
                  {[
                    ['Free Shipping', 'Orders over $100'],
                    ['Easy Returns', '14-day window'],
                    ['Premium Picks', 'Curated collections'],
                  ].map(([title, text]) => (
                    <div
                      key={title}
                      className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"
                    >
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="mt-1 text-xs text-white/70">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pointer-events-none absolute bottom-0 right-0 hidden w-[48%] lg:block">
                <img
                  src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80"
                  alt="Fashion campaign"
                  className="h-[560px] w-full object-cover [mask-image:linear-gradient(to_top,black_80%,transparent)]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:gap-6">
              <div className="overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-rose-50 to-orange-50 p-5 shadow-sm ring-1 ring-slate-200 sm:rounded-[2rem] sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-500 sm:text-xs">
                      Limited Offer
                    </p>
                    <h3 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                      Up to 30% off
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600 sm:leading-7">
                      Refresh your wardrobe with new-season essentials and premium picks.
                    </p>
                  </div>
                  <span className="flex justify-center items-center rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-rose-600 shadow-sm max-w-[200px] truncate sm:text-xs">
                    Sale Live
                  </span>
                </div>

                <div className="mt-5 overflow-hidden rounded-[1.25rem] sm:mt-6 sm:rounded-[1.5rem]">
                  <img
                    src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
                    alt="Promo"
                    className="h-44 w-full object-cover sm:h-56"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                <div className="overflow-hidden rounded-[1.5rem] bg-sky-50 p-5 shadow-sm ring-1 ring-slate-200 sm:rounded-[2rem]">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-600 sm:text-xs">
                    Tech Picks
                  </p>
                  <h4 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                    Smart gadgets
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-slate-600 sm:leading-7">
                    Daily-use electronics with a clean modern storefront feel.
                  </p>
                </div>

                <div className="overflow-hidden rounded-[1.5rem] bg-emerald-50 p-5 shadow-sm ring-1 ring-slate-200 sm:rounded-[2rem]">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-600 sm:text-xs">
                    Home Living
                  </p>
                  <h4 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                    Better spaces
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-slate-600 sm:leading-7">
                    Beautiful essentials for comfort, lifestyle, and modern interiors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-6 pt-2 sm:pb-8">
        <div className="container-app">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {trustItems.map((item, index) => (
              <div
                key={item.title}
                className="group rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100">
                    {index === 0 && <BadgeCheck size={22} />}
                    {index === 1 && <ShieldCheck size={22} />}
                    {index === 2 && <RefreshCcw size={22} />}
                    {index === 3 && <CreditCard size={22} />}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedProducts />

      <section className="section-space pt-2">
        <div className="container-app">
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            {promoBlocks.map((item) => (
              <div
                key={item.title}
                className={`overflow-hidden rounded-[1.5rem] bg-gradient-to-br ${item.tone} p-6 shadow-sm ring-1 ring-slate-200 sm:rounded-[2rem] sm:p-8`}
              >
                <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                  {item.tag}
                </span>
                <h3 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">{item.text}</p>
                <Link href="/products" className="mt-6 inline-flex w-full btn-secondary sm:w-auto">
                  Shop Offer
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-6 sm:pt-8">
        <div className="container-app">
          <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <span className="badge-ui">Shop by category</span>
              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
                Discover collections that match your style
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Better category merchandising makes the homepage feel like a real e-commerce brand.
              </p>
            </div>

            <Link href="/products" className="btn-secondary w-full sm:w-auto">
              Explore All Products
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {categoryCards.map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:rounded-[2rem]"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-60 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-72"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                  <Link
                    href="/products"
                    className="mt-5 inline-flex text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                  >
                    Browse collection →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-app">
          <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            <div>
              <span className="badge-ui">About CommerceFlow</span>
              <h2 className="mt-5 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
                A premium storefront concept with real admin direction
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                CommerceFlow is designed to demonstrate refined visuals, better product presentation,
                smoother hierarchy, and a structure that can grow into a full storefront plus admin dashboard.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Link href="/products" className="btn-primary w-full sm:w-auto">
                  Explore Store
                </Link>
                <Link href="/admin" className="btn-secondary w-full sm:w-auto">
                  View Admin Preview
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              {benefits.map((item) => (
                <div key={item.title} className="card-ui bg-white p-5 sm:p-6">
                  <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-2">
        <div className="container-app">
          <div className="overflow-hidden rounded-[1.5rem] bg-slate-950 px-5 py-8 text-white shadow-[0_24px_60px_rgba(15,23,42,0.16)] sm:rounded-[2rem] sm:px-8 sm:py-10 lg:px-14 lg:py-14">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  New season campaign
                </p>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-4xl lg:text-5xl">
                  Refresh your collection with pieces designed to stand out
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                  Explore live products, discover featured categories, and turn this project
                  into a stronger storefront experience with a more premium shopping flow.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/products"
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100 sm:w-auto"
                >
                  Shop Collection
                </Link>

                <Link
                  href="/products"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20 sm:w-auto"
                >
                  Explore New Arrivals
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}