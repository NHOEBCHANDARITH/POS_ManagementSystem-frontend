import { TrendingUp } from "lucide-react";

export default function StatCard({ label, value, icon: Icon, change, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-rose-50 text-rose-600",
    orange: "bg-orange-50 text-orange-600",
  };
  return (
    <article className="flex min-w-0 items-start justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <p className="text-xs font-semibold text-slate-500">{label}</p>
        <strong className="mt-2 block text-2xl font-extrabold tracking-tight text-slate-950">
          {value}
        </strong>
        {change && (
          <span className="mt-2 flex items-center gap-1 text-[10px] font-bold text-emerald-600">
            <TrendingUp size={13} /> {change}{" "}
            <em className="font-normal not-italic text-slate-400">vs previous period</em>
          </span>
        )}
      </div>
      <span className={`grid h-10 w-10 place-items-center rounded-lg ${tones[tone]}`}>
        <Icon size={21} />
      </span>
    </article>
  );
}
