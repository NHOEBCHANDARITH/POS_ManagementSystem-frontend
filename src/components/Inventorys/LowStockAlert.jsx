const joinList = (items) =>
  items.length <= 2 ? items.join(" and ") : `${items.slice(0, -1).join(", ")}, and ${items.at(-1)}`;

export default function LowStockAlert({ items, active, onFilter, onClear }) {
  if (items.length === 0) return null;

  const text = joinList(items.map((p) => `${p.name} (${p.qty} left)`));

  return (
    <div role="alert" className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 gap-3">
        <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 3 1.8 17h16.4L10 3Z" />
          <path d="M10 8v4M10 14.5h.01" />
        </svg>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-amber-950">Low Stock Alert</p>
          <p className="text-xs text-amber-900/90">{text} need restock.</p>
        </div>
      </div>
      <button
        onClick={active ? onClear : onFilter}
        className="shrink-0 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand/30"
      >
        {active ? "Clear filter" : "Filter Low & Out"}
      </button>
    </div>
  );
}
