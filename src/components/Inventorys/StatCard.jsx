import { panel } from "../../data/catalog";
import { muted } from "../../data/inventory";
export default function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className={panel + " flex flex-wrap items-center gap-3 p-4 sm:p-5"}>
      <span className={"grid size-11 place-items-center rounded-xl " + color}>
        <Icon size={23} />
      </span>
      <div>
        <p className={"text-sm " + muted}>{label}</p>
        <strong className="text-2xl sm:text-3xl">{value}</strong>
      </div>
    </div>
  );
}
