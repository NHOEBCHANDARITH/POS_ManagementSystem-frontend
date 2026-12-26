import { STATUS } from "../../data/inventory";
export function StatusBadge({ status }) {
  const item = STATUS[status];
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap " +
        item.pill
      }
    >
      <span className="size-1.5 rounded-full bg-current" />
      {item.label}
    </span>
  );
}
export function CategoryBadge({ category }) {
  return (
    <span className="text-sm text-slate-600 dark:text-slate-300">
      {category}
    </span>
  );
}
