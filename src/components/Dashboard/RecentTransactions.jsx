import { ArrowRight, Ellipsis } from 'lucide-react'
import { dateTime, money } from '../../data/dashboardData'

const badges = { Completed: 'bg-green-50 text-green-800', Pending: 'bg-amber-50 text-amber-900', Refunded: 'bg-slate-100 text-slate-700' }
const columns = ['Receipt', 'Date & time', 'Customer', 'Cashier', 'Payment', 'Total', 'Status', 'Action']

export default function RecentTransactions({ rows, expanded, onExpand, onDetails }) {
  return (
    <section id="recent-transactions" tabIndex={-1} className="min-w-0 scroll-mt-20 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_#0f172a08]">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div><h2 className="text-base font-semibold tracking-tight">{expanded ? 'Sales History Preview' : 'Recent Transactions'}</h2><p className="mt-1 text-sm text-slate-600">Latest sales in the selected period</p></div>
        <button onClick={onExpand} aria-expanded={expanded} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-semibold text-blue-700 hover:bg-blue-50">{expanded ? 'Show less' : 'View all'}<ArrowRight size={15} aria-hidden="true" /></button>
      </div>
      <div tabIndex={0} role="region" aria-label="Transactions table" className={`overflow-auto ${expanded ? 'max-h-96' : ''}`}>
        <table className="w-full border-collapse whitespace-nowrap text-left text-sm">
          <thead className="bg-slate-50 text-slate-600"><tr>{columns.map(label => <th scope="col" key={label} className="border-y border-slate-200 px-3 py-2.5 font-medium first:pl-4">{label}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-100">
            {rows.slice(0, expanded ? rows.length : 5).map(row => (
              <tr key={row.id} className="text-slate-600">
                <th scope="row" className="py-2 pl-4 pr-3 text-left font-semibold text-blue-700">{row.id}</th>
                <td className="px-3">{dateTime.format(row.date)}</td><td className="px-3">{row.customer}</td>
                <td className="px-3">{row.cashier}</td><td className="px-3">{row.method}</td>
                <td className="px-3 font-semibold text-slate-900">{money.format(row.total)}</td>
                <td className="px-3"><span className={`rounded-full px-2 py-1 text-xs font-semibold ${badges[row.status]}`}>{row.status}</span></td>
                <td className="px-3"><button onClick={() => onDetails(row)} title="View details" aria-label={`View details for ${row.id}`} className="grid size-11 place-items-center rounded-md hover:bg-slate-100"><Ellipsis size={18} /></button></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={columns.length} className="px-4 py-8 text-center text-slate-600">No transactions in this date range.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}
