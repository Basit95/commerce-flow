import Link from 'next/link'

const footerLinks = {
  shop: [
    { label: 'All Products', href: '/products' },
    { label: 'New Arrivals', href: '/products' },
    { label: 'Best Sellers', href: '/products' },
    { label: 'Collections', href: '/products' },
  ],
  company: [
    { label: 'About Us', href: '/' },
    { label: 'Storefront', href: '/' },
    { label: 'Admin Preview', href: '/admin' },
    { label: 'Contact', href: '/' },
  ],
  support: [
    { label: 'Shipping Info', href: '/' },
    { label: 'Returns', href: '/' },
    { label: 'Payments', href: '/' },
    { label: 'Help Center', href: '/' },
  ],
}

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="container-app py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_0.9fr_0.9fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-400 text-lg font-bold text-white shadow-md">
                C
              </div>

              <div>
                <p className="text-lg font-bold tracking-tight text-slate-900">
                  Commerce<span className="text-indigo-600">Flow</span>
                </p>
                <p className="text-xs text-slate-500">Premium commerce platform</p>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
              CommerceFlow is a premium e-commerce storefront and admin dashboard concept
              built to showcase elegant frontend design, product presentation, and modern
              business UI structure.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {['Secure Checkout', 'Free Shipping', 'Premium UI'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
              Shop
            </h3>
            <div className="mt-5 space-y-3">
              {footerLinks.shop.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-slate-600 transition hover:text-slate-900"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
              Company
            </h3>
            <div className="mt-5 space-y-3">
              {footerLinks.company.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-slate-600 transition hover:text-slate-900"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
              Support
            </h3>
            <div className="mt-5 space-y-3">
              {footerLinks.support.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-slate-600 transition hover:text-slate-900"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} CommerceFlow. Built as a premium commerce portfolio project.</p>
          <div className="flex flex-wrap gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  )
}