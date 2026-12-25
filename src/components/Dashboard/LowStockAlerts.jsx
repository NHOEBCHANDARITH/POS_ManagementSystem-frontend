import { TriangleAlert } from 'lucide-react'
import { products, stockStatus } from '../../data/dashboardData'

function ProductArt({ kind }) {
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true" className="size-11 shrink-0 rounded-lg border border-slate-200 bg-slate-100">
      <ellipse cx="26" cy="36" rx="18" ry="4" fill="#cbd5e1" />
      {kind === 'keyboard' ? <g transform="rotate(-12 26 26)"><rect x="7" y="17" width="38" height="21" rx="3" fill="#334155" />{[0, 1, 2].map(row => [0, 1, 2, 3, 4, 5].map(col => <rect key={`${row}-${col}`} x={10 + col * 5.5} y={20 + row * 5} width="4" height="3" rx="0.7" fill="#94a3b8" />))}</g>
        : kind === 'hub' ? <g transform="rotate(-19 26 26)"><path d="M38 24h5q4 0 4-5v-4" fill="none" stroke="#334155" strokeWidth="2" /><rect x="8" y="20" width="32" height="14" rx="4" fill="#64748b" /><path d="M13 30h5m3 0h5m3 0h5" stroke="#0f172a" strokeWidth="2" /></g>
        : <g transform="rotate(-12 26 26)"><rect x="15" y="10" width="22" height="32" rx="4" fill="#334155" /><rect x="19" y="16" width="14" height="15" rx="2" fill="#1e293b" /><path d="M22 24h8m-8 3h5" stroke="#93c5fd" /><rect x="23" y="37" width="6" height="2" rx="1" fill="#94a3b8" /></g>}
    </svg>
  )
}

export default function LowStockAlerts() {
  const alerts = products.filter(item => stockStatus(item) !== 'In stock')
  return (
    <section id="stock-alerts" tabIndex={-1} className="min-w-0 scroll-mt-20 rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_#0f172a08]">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div><h2 className="text-base font-semibold tracking-tight">Low Stock Alerts</h2><p className="mt-1 text-sm text-slate-600">Products that need attention</p></div>
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-900"><TriangleAlert size={13} aria-hidden="true" /> {alerts.length} alerts</span>
      </div>
      <ul className="divide-y divide-slate-100 border-t border-slate-200">
        {alerts.map(item => (
          <li key={item.sku} className="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-4 py-3">
            <ProductArt kind={item.kind} />
            <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{item.name}</p><p className="mt-0.5 text-sm text-slate-600">{item.sku}</p></div>
            <div className="text-right"><p className={`text-xs font-semibold ${item.stock ? 'text-orange-800' : 'text-red-700'}`}>{stockStatus(item)}</p><p className="mt-0.5 text-sm text-slate-600">{item.stock} left · Min {item.min}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}
