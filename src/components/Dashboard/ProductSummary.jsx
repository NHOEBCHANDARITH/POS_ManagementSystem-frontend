import { Boxes, CircleAlert, PackageCheck, PackageX } from 'lucide-react'
import { products, stockStatus } from '../../data/dashboardData'

export default function ProductSummary() {
  const stats = [
    ['Total Products', products.length, Boxes, 'bg-blue-50 text-blue-700'],
    ['In Stock', products.filter(item => stockStatus(item) === 'In stock').length, PackageCheck, 'bg-green-50 text-green-800'],
    ['Low Stock', products.filter(item => stockStatus(item) === 'Low stock').length, CircleAlert, 'bg-orange-50 text-orange-800'],
    ['Out of Stock', products.filter(item => stockStatus(item) === 'Out of stock').length, PackageX, 'bg-red-50 text-red-700'],
  ]
  return (
    <section className="rounded-xl border border-slate-200 bg-white px-4 pt-4 shadow-[0_1px_2px_#0f172a08] sm:px-[18px]">
      <h2 className="text-base font-semibold tracking-tight">Product Overview</h2>
      <div className="grid grid-cols-2 gap-y-3 py-3 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
        {stats.map(([label, value, Icon, color]) => (
          <div className="flex items-center gap-2.5 pr-2 sm:not-first:pl-3 xl:not-first:pl-5" key={label}>
            <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${color}`}><Icon size={17} aria-hidden="true" /></span>
            <div><p className="text-sm text-slate-600">{label}</p><p className="text-xl font-bold leading-tight tabular-nums">{value}</p></div>
          </div>
        ))}
      </div>
    </section>
  )
}
