export default function StatCard({ label, value, hint, valueClassName = "", hintClassName = "text-slate-500" }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className={`mt-1 text-3xl font-semibold tracking-tight ${valueClassName}`}>{value}</p>
      <p className={`mt-1 text-xs ${hintClassName}`}>{hint}</p>
    </div>
  );
}
