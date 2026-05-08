export default function AnnouncementBar() {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 text-white">
      <div className="container-app flex min-h-11 flex-col items-center justify-center gap-1 py-2 text-center text-xs font-medium sm:flex-row sm:justify-between sm:text-sm">
        <p>Free shipping on orders over $100</p>
        <p className="hidden sm:block">New season arrivals are now live</p>
        <p>Easy returns within 14 days</p>
      </div>
    </div>
  )
}