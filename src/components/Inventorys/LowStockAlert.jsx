import { TriangleAlert } from "lucide-react";
export default function LowStockAlert({ counts, active, onClick }) {
  if (!counts.lowout) return null;
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
      <TriangleAlert size={18} />
      <span>
        <b>Reorder alert</b> · {counts.low} low stock, {counts.out} out of stock
      </span>
      <button
        className="ml-auto font-semibold underline underline-offset-4"
        onClick={onClick}
      >
        {active ? "Show all" : "Review items"}
      </button>
    </div>
  );
}
