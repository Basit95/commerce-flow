import Link from 'next/link'

type SuccessPageProps = {
  searchParams: Promise<{
    orderId?: string
    items?: string
    amount?: string
  }>
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams

  const orderId = params.orderId || 'CF-ORDER'
  const items = params.items || '0'
  const amount = params.amount || '0'

  return (
    <section className="section-space pt-6 sm:pt-8">
      <div className="container-app">
        <div className="mx-auto max-w-3xl rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:rounded-[2rem] sm:p-8 lg:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
            ✓
          </div>

          <div className="mt-6 text-center">
            <span className="badge-ui">Order Confirmed</span>

            <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
              Thank you for your purchase
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Your order has been placed successfully. This is a mock checkout flow
              for the CommerceFlow project.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3">
            <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5 text-center sm:rounded-[1.5rem]">
              <p className="text-sm text-slate-500">Order ID</p>
              <p className="mt-2 break-words text-lg font-bold text-slate-900">{orderId}</p>
            </div>

            <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5 text-center sm:rounded-[1.5rem]">
              <p className="text-sm text-slate-500">Items</p>
              <p className="mt-2 text-lg font-bold text-slate-900">{items}</p>
            </div>

            <div className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5 text-center sm:rounded-[1.5rem]">
              <p className="text-sm text-slate-500">Amount</p>
              <p className="mt-2 text-lg font-bold text-slate-900">${amount}</p>
            </div>
          </div>

          <div className="mt-8 rounded-[1.25rem] border border-slate-200 bg-gradient-to-r from-indigo-50 to-sky-50 p-5 sm:mt-10 sm:rounded-[1.5rem] sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
              What happens next?
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              In a real e-commerce application, the user would receive an email confirmation,
              shipping updates, and order tracking. Here, this success page completes the
              storefront checkout journey for portfolio demonstration.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <Link href="/products" className="btn-primary w-full sm:w-auto">
              Continue Shopping
            </Link>

            <Link href="/" className="btn-secondary w-full sm:w-auto">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}