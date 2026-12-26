export const STATUS = {
  in: { label: "In stock", pill: "bg-emerald-100 text-emerald-800" },
  low: { label: "Low stock", pill: "bg-amber-100 text-amber-800" },
  out: { label: "Out of stock", pill: "bg-rose-100 text-rose-800" },
};
export const MOVEMENT_TYPES = {
  in: "Stock in",
  out: "Stock out",
  adjust: "Adjustment",
};
export const muted = "text-slate-500 dark:text-slate-400";
export const dateTime = (s) =>
  s
    ? new Date(s).toLocaleString("en-GB", {
        timeZone: "Asia/Phnom_Penh",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";
