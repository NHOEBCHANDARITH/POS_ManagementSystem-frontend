export default function CatalogSkeleton({ label }) {
  return (
    <div role="status" aria-label={label} className="min-h-[520px] space-y-5">
      <span className="sr-only">{label}…</span>
      <div className="h-10 w-48 animate-pulse rounded-md bg-slate-200 dark:bg-slate-700" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((key) => <div key={key} className="h-24 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-700" />)}
      </div>
      <div className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-700" />
    </div>
  );
}
