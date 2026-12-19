import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

const colors = {
  blue: 'bg-blue-50 text-blue-700',
  violet: 'bg-violet-50 text-violet-700',
  teal: 'bg-teal-50 text-teal-700',
  orange: 'bg-orange-50 text-orange-800',
}

export default function SummaryCard({ label, value, icon: Icon, color, previous, current, caption }) {
  const change = previous ? (current - previous) / previous * 100 : null
  const Direction = change < 0 ? ArrowDownRight : ArrowUpRight
  return (
    <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_#0f172a08] xl:p-[18px]">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-medium text-slate-600">{label}</h2>
        <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${colors[color]}`}><Icon size={19} aria-hidden="true" /></span>
      </div>
      <p className="mt-1 text-[clamp(1.4rem,2.1vw,2rem)] font-bold tracking-[-0.055em] tabular-nums">{value}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
        {change !== null && (
          <span className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold ${change < 0 ? 'bg-red-50 text-red-700' : change > 0 ? 'bg-green-50 text-green-800' : 'bg-slate-100 text-slate-700'}`}>
            {change !== 0 && <Direction size={13} aria-hidden="true" />}{change > 0 ? '+' : ''}{change.toFixed(1)}%
          </span>
        )}
        <span>{caption || (change === null ? 'No prior-period sales' : 'vs. previous period')}</span>
      </div>
    </article>
  )
}
