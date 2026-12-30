import {
  Banknote,
  CalendarDays,
  CheckCircle2,
  Eye,
  Printer,
  ReceiptText,
  RotateCcw,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import StatCard from "../../components/POS/StatCard.jsx";
import StatusBadge from "../../components/POS/StatusBadge.jsx";

export default function SalesHistory({ transactions, onRefund }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [selected, setSelected] = useState(null);
  const query = search.trim().toLowerCase();
  const filtered = useMemo(() => transactions.filter(
    (item) =>
      (item.id.toLowerCase().includes(query) ||
        item.customer.toLowerCase().includes(query)) &&
      (status === "All statuses" || item.status === status)
  ), [transactions, query, status]);
  const metrics = useMemo(
    () => ({
      sales: transactions
        .filter((item) => item.status === "Completed")
        .reduce((sum, item) => sum + item.total, 0),
      completed: transactions.filter((item) => item.status === "Completed").length,
      refunded: transactions.filter((item) => item.status === "Refunded").length,
    }),
    [transactions]
  );
  return (
    <section>
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-950">Sales history</h2>
        <p className="mt-1 text-xs text-slate-500">
          Search, review, print, and adjust saved transactions.
        </p>
      </div>
      <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total transactions" value={transactions.length} icon={ReceiptText} />
        <StatCard
          label="Total sales"
          value={`$${metrics.sales.toFixed(2)}`}
          icon={Banknote}
          tone="green"
        />
        <StatCard label="Completed" value={metrics.completed} icon={CheckCircle2} />
        <StatCard label="Refunded" value={metrics.refunded} icon={RotateCcw} tone="red" />
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-2 border-b border-slate-200 p-4 lg:grid-cols-[minmax(240px,1fr)_170px_150px_150px]">
          <label className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3">
            <Search size={16} className="text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full text-xs outline-none"
              placeholder="Search receipt or customer..."
            />
          </label>
          <button className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs text-slate-600">
            <CalendarDays size={15} /> Jun 12 – Jun 18
          </button>
          <select className="rounded-lg border border-slate-200 px-3 text-xs text-slate-600">
            <option>All payments</option>
            <option>Card</option>
            <option>Cash</option>
          </select>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 text-xs text-slate-600"
          >
            <option>All statuses</option>
            <option>Completed</option>
            <option>Pending</option>
            <option>Refunded</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
              <tr>
                {[
                  "Receipt",
                  "Date & time",
                  "Customer",
                  "Cashier",
                  "Items",
                  "Payment",
                  "Total",
                  "Status",
                  "Actions",
                ].map((label) => (
                  <th key={label} className="px-4 py-3">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-slate-100 text-slate-600 hover:bg-slate-50/60"
                >
                  <td className="px-4 py-4 font-bold text-slate-800">{item.id}</td>
                  <td className="px-4 py-4">{new Date(item.date).toLocaleString()}</td>
                  <td className="px-4 py-4">{item.customer}</td>
                  <td className="px-4 py-4">{item.cashier}</td>
                  <td className="px-4 py-4">{item.items}</td>
                  <td className="px-4 py-4">{item.payment}</td>
                  <td className="px-4 py-4 font-bold text-slate-800">${item.total.toFixed(2)}</td>
                  <td className="px-4 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-1">
                      <button
                        onClick={() => setSelected(item)}
                        className="grid h-8 w-8 place-items-center rounded border border-slate-200"
                      >
                        <Eye size={14} />
                      </button>
                      <button className="grid h-8 w-8 place-items-center rounded border border-slate-200">
                        <Printer size={14} />
                      </button>
                      <button
                        disabled={item.status !== "Completed"}
                        onClick={() => onRefund(item.id)}
                        className="grid h-8 w-8 place-items-center rounded border border-slate-200 disabled:opacity-30"
                      >
                        <RotateCcw size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {selected && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex justify-between">
              <div>
                <h3 className="font-bold text-slate-900">{selected.id}</h3>
                <p className="text-xs text-slate-400">Transaction details</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                ["Customer", selected.customer],
                ["Cashier", selected.cashier],
                ["Payment", selected.payment],
                ["Total", `$${selected.total.toFixed(2)}`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-slate-50 p-3">
                  <span className="text-[9px] uppercase text-slate-400">{label}</span>
                  <strong className="block text-xs text-slate-800">{value}</strong>
                </div>
              ))}
            </div>
            <button
              onClick={() => setSelected(null)}
              className="mt-5 h-10 w-full rounded-lg bg-blue-600 text-xs font-bold text-white"
            >
              Close details
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
