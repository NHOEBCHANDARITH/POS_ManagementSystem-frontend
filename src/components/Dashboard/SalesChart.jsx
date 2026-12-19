import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { money } from '../../data/dashboardData'

const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })
const axis = { fill: '#475569', fontSize: 12 }
const tooltip = { borderRadius: 10, borderColor: '#e2e8f0', fontSize: 14 }

export default function SalesChart({ series, revenue = false, grouping, onGrouping }) {
  const Chart = revenue ? AreaChart : BarChart
  return (
    <section className="min-w-0 rounded-xl border border-slate-200 bg-white px-4 pt-4 pb-3 shadow-[0_1px_2px_#0f172a08] xl:px-[18px]">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold tracking-tight">{revenue ? 'Revenue Trend' : 'Sales Overview'}</h2>
          <p className="mt-1 text-sm text-slate-600">{revenue ? 'Revenue from completed transactions' : 'Completed transactions over time'}</p>
        </div>
        {revenue && (
          <div role="group" aria-label="Chart interval" className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {['Daily', 'Weekly', 'Monthly'].map(interval => (
              <button key={interval} onClick={() => onGrouping(interval)} aria-pressed={grouping === interval}
                className={`min-h-11 rounded-md px-2.5 text-sm font-medium ${grouping === interval ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-950'}`}>{interval}</button>
            ))}
          </div>
        )}
      </div>
      <div className="h-[190px] min-w-0">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <Chart data={series} margin={{ top: 7, right: 14, left: 0, bottom: 0 }} aria-label={revenue ? 'Revenue by period' : 'Completed transactions by period'}>
            {revenue && <defs><linearGradient id="revenue-wash" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity={0.19} /><stop offset="100%" stopColor="#2563eb" stopOpacity={0.015} /></linearGradient></defs>}
            <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="4 4" />
            <XAxis dataKey="label" tick={axis} tickLine={false} axisLine={false} tickMargin={9} minTickGap={24} />
            <YAxis tick={axis} tickLine={false} axisLine={false} tickMargin={6} width={revenue ? 55 : 39} allowDecimals={false} tickFormatter={value => `${revenue ? '$' : ''}${compact.format(value)}`} />
            <Tooltip contentStyle={tooltip} formatter={value => revenue ? money.format(value) : value} cursor={revenue ? { stroke: '#93c5fd' } : { fill: '#eff6ff' }} />
            {revenue
              ? <Area name="Revenue" dataKey="revenue" type="monotone" stroke="#2563eb" strokeWidth={2.5} fill="url(#revenue-wash)" dot={series.length === 1} isAnimationActive={false} />
              : <Bar name="Sales" dataKey="sales" fill="#2563eb" radius={[4, 4, 0, 0]} maxBarSize={36} isAnimationActive={false} />}
          </Chart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
