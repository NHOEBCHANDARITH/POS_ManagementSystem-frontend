import { useEffect, useRef, useState } from "react";
import {
  Activity,
  CheckCircle2,
  CircleAlert,
  Users,
  Download,
  Search,
  ChevronRight,
  ChevronLeft,
  X,
  Clock3,
  Filter,
  Package,
  LogIn,
  Settings,
  ShoppingBag,
  Layers,
  Boxes,
} from "lucide-react";

const KEY = "ptc-pos.activity.v1";
const EVENT = "pos-activity-change";
const icons = {
  Products: Package,
  Categories: Layers,
  Inventory: Boxes,
  Authentication: LogIn,
  Settings,
  Sales: ShoppingBag,
  Users,
};
const panel =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800";
const field =
  "min-h-10 min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const button =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold disabled:opacity-40";
const zone = "Asia/Phnom_Penh";
const day = new Intl.DateTimeFormat("sv-SE", {
  timeZone: zone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const date = new Intl.DateTimeFormat("en-GB", {
  timeZone: zone,
  day: "2-digit",
  month: "short",
  year: "numeric",
});
const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: zone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const fields = [
  "id",
  "user",
  "role",
  "module",
  "action",
  "details",
  "status",
  "timestamp",
];
function read() {
  const data = JSON.parse(localStorage.getItem(KEY) ?? "[]");
  if (
    !Array.isArray(data) ||
    data.some(
      (r) =>
        !r ||
        fields.some((k) => typeof r[k] !== "string") ||
        !Number.isFinite(Date.parse(r.timestamp)) ||
        !["Success", "Failed"].includes(r.status),
    )
  )
    throw Error("Invalid log data");
  return data;
}
// Call after a POS operation. Never pass passwords, tokens or payment credentials.
export function logActivity({
  user,
  role = "",
  module,
  action,
  details = "",
  status = "Success",
}) {
  try {
    if (
      ![user, module, action].every((s) => typeof s === "string" && s.trim()) ||
      typeof role !== "string" ||
      typeof details !== "string" ||
      !["Success", "Failed"].includes(status)
    )
      return false;
    const row = {
      id:
        crypto.randomUUID?.() ??
        Date.now() + "-" + Math.random().toString(36).slice(2),
      user,
      role,
      module,
      action,
      details,
      status,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(KEY, JSON.stringify([row, ...read()].slice(0, 1000)));
    window.dispatchEvent(new Event(EVENT));
    return true;
  } catch {
    return false;
  }
}
function load() {
  try {
    return read();
  } catch {
    return null;
  }
}
function download(rows) {
  const quote = (value) => {
    const text = String(value);
    return (
      '"' +
      (/^\s*[=+@-]|^[\t\r\n]/.test(text) ? "'" : "") +
      text.replaceAll('"', '""') +
      '"'
    );
  };
  const csv = [fields, ...rows.map((row) => fields.map((k) => row[k]))]
    .map((line) => line.map(quote).join(","))
    .join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
  );
  link.download = "activity-" + day.format(new Date()) + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
function Badge({ status }) {
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold " +
        (status === "Success"
          ? "bg-emerald-100 text-emerald-800"
          : "bg-rose-100 text-rose-800")
      }
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
function Details({ row, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      aria-labelledby="activity-title"
      className="m-auto w-[min(92vw,480px)] rounded-2xl bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-950/40 dark:bg-slate-800 dark:text-white"
    >
      <header className="mb-4 flex items-center justify-between">
        <h2 id="activity-title" className="text-xl font-bold">
          Activity details
        </h2>
        <button type="button" aria-label="Close" onClick={close}>
          <X size={20} />
        </button>
      </header>
      <dl className="divide-y divide-slate-100 text-sm dark:divide-slate-700">
        {[
          ["Action", row.action],
          ["Status", <Badge key="status" status={row.status} />],
          ["User", row.user],
          ["Role", row.role],
          ["Module", row.module],
          [
            "Local time",
            date.format(new Date(row.timestamp)) +
            " · " +
            time.format(new Date(row.timestamp)) +
            " ICT",
          ],
          ["Details", row.details],
          ["Log ID", row.id],
        ].map(([label, value]) => (
          <div key={label} className="grid grid-cols-[90px_1fr] gap-3 py-3">
            <dt className={muted}>{label}</dt>
            <dd className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">
              {value || "—"}
            </dd>
          </div>
        ))}
      </dl>
    </dialog>
  );
}
const blank = { query: "", module: "", user: "", status: "", from: "", to: "" };
export default function ActivityLogsPage({ previewRows }) {
  const [stored, setStored] = useState(load);
  const [filters, setFilters] = useState(blank);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    const refresh = () => setStored(load());
    window.addEventListener(EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  const all = previewRows ?? stored ?? [];
  function change(key, value) {
    setFilters((old) => ({ ...old, [key]: value }));
    setPage(1);
  }
  function reset() {
    setFilters(blank);
    setPage(1);
  }
  const unique = (key) => [...new Set(all.map((r) => r[key]))].sort();
  const invalid = filters.from && filters.to && filters.from > filters.to;
  const query = filters.query.trim().toLowerCase();
  const rows = all
    .filter((r) => {
      const d = day.format(new Date(r.timestamp));
      return (
        ["module", "user", "status"].every(
          (k) => !filters[k] || r[k] === filters[k],
        ) &&
        (!filters.from || d >= filters.from) &&
        (!filters.to || d <= filters.to) &&
        fields.some((k) => r[k].toLowerCase().includes(query))
      );
    })
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
  const pages = Math.max(1, Math.ceil(rows.length / 8));
  const current = Math.min(page, pages);
  const start = (current - 1) * 8;
  const failed = all.filter((r) => r.status === "Failed").length;
  const stats = [
    ["All activities", all.length, Activity, "bg-blue-100 text-blue-700"],
    [
      "Successful",
      all.length - failed,
      CheckCircle2,
      "bg-emerald-100 text-emerald-700",
    ],
    ["Failed", failed, CircleAlert, "bg-rose-100 text-rose-700"],
    ["Users", unique("user").length, Users, "bg-violet-100 text-violet-700"],
  ];
  if (!previewRows && !stored)
    return (
      <p role="alert">
        Unable to read activity logs. Check your browser storage.
      </p>
    );
  return (
    <section className="min-w-0 space-y-5 text-slate-900 dark:text-slate-100 [&_button:enabled]:cursor-pointer">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Activity Logs
          </h1>
          <p className={"mt-1 text-sm " + muted}>
            {previewRows ? "Demo data · " : ""}Review staff actions and changes
            on this device.
          </p>
        </div>
        <button
          type="button"
          disabled={!rows.length}
          className={
            button +
            " bg-blue-600 px-4 py-3 text-white shadow-sm hover:bg-blue-700"
          }
          onClick={() => download(rows)}
        >
          <Download size={18} />
          Export CSV
        </button>
      </header>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([label, n, Icon, color]) => (
          <div
            key={label}
            className={panel + " flex flex-wrap items-center gap-3 p-4 sm:p-5"}
          >
            <span
              className={"grid size-11 place-items-center rounded-xl " + color}
            >
              <Icon size={22} />
            </span>
            <div>
              <p className={"text-sm " + muted}>{label}</p>
              <strong className="text-2xl sm:text-3xl">{n}</strong>
            </div>
          </div>
        ))}
      </div>
      <div className={panel + " overflow-hidden"}>
        <div className="space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Activity history</h2>
            <span className={"flex items-center gap-1.5 text-xs " + muted}>
              <Clock3 size={15} />
              Phnom Penh · UTC+7
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-0 flex-[1_1_260px]">
              <Search
                className="absolute top-3 left-3 text-slate-400"
                size={17}
              />
              <input
                type="search"
                aria-label="Search logs"
                placeholder="Search actions, users or details..."
                className={field + " w-full pl-10"}
                value={filters.query}
                onChange={(e) => change("query", e.target.value)}
              />
            </div>
            {["module", "user", "status"].map((k) => (
              <select
                key={k}
                aria-label={"Filter by " + k}
                className={field + " max-w-full flex-[1_1_130px]"}
                value={filters[k]}
                onChange={(e) => change(k, e.target.value)}
              >
                <option value="">
                  All {k === "status" ? "statuses" : k + "s"}
                </option>
                {(k === "status" ? ["Success", "Failed"] : unique(k)).map(
                  (value) => (
                    <option key={value}>{value}</option>
                  ),
                )}
              </select>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {["from", "to"].map((k) => (
              <label
                key={k}
                className={"flex items-center gap-2 text-sm " + muted}
              >
                {k === "from" ? "From" : "To"}
                <input
                  type="date"
                  value={filters[k]}
                  className={field + " dark:[color-scheme:dark]"}
                  onChange={(e) => change(k, e.target.value)}
                />
              </label>
            ))}
            <button
              type="button"
              onClick={reset}
              className={
                button +
                " text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-slate-700"
              }
            >
              <Filter size={15} />
              Clear filters
            </button>
          </div>
          {invalid && (
            <p role="alert" className="text-sm text-rose-600">
              Start date must be on or before end date.
            </p>
          )}
        </div>
        <div className="overflow-x-auto px-4">
          <table className="w-full text-left text-sm">
            <thead className="hidden bg-slate-50 text-slate-600 lg:table-header-group dark:bg-slate-900 dark:text-slate-300">
              <tr>
                {[
                  "Date & time",
                  "User",
                  "Activity",
                  "Module",
                  "Status",
                  "Details",
                ].map((t) => (
                  <th
                    key={t}
                    className="px-3 py-3 font-semibold last:text-right"
                  >
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="block divide-y divide-slate-100 lg:table-row-group dark:divide-slate-700">
              {rows.slice(start, start + 8).map((r) => {
                const Icon = Object.hasOwn(icons, r.module)
                  ? icons[r.module]
                  : Activity;
                const stamp = new Date(r.timestamp);
                return (
                  <tr
                    key={r.id}
                    className="flex flex-wrap items-center gap-3 py-4 hover:bg-blue-50/50 lg:table-row dark:hover:bg-slate-700/50 [&>td]:lg:px-3 [&>td]:lg:py-3"
                  >
                    <td className="whitespace-nowrap">
                      <span className="font-medium">{time.format(stamp)}</span>
                      <div className={"text-xs " + muted}>
                        {date.format(stamp)}
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                          {r.user
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </span>
                        <div>
                          <div className="max-w-36 truncate font-medium">
                            {r.user}
                          </div>
                          <div className={"text-xs " + muted}>{r.role}</div>
                        </div>
                      </div>
                    </td>
                    <td className="w-full lg:w-auto">
                      <p className="font-medium [overflow-wrap:anywhere]">
                        {r.action}
                      </p>
                      <p
                        className={"mt-0.5 max-w-64 truncate text-xs " + muted}
                      >
                        {r.details}
                      </p>
                    </td>
                    <td>
                      <span className={"flex items-center gap-1.5 " + muted}>
                        <Icon size={15} />
                        {r.module}
                      </span>
                    </td>
                    <td>
                      <Badge status={r.status} />
                    </td>
                    <td className="ml-auto text-right">
                      <button
                        type="button"
                        aria-label={"View " + r.action}
                        onClick={() => setSelected(r)}
                        className="inline-grid size-9 place-items-center rounded-lg border border-slate-200 hover:text-blue-600 dark:border-slate-600"
                      >
                        <ChevronRight size={17} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {!rows.length && (
          <div className={"p-10 text-center text-sm " + muted}>
            <Activity className="mx-auto mb-3" size={28} />
            {all.length
              ? "No activities match your filters."
              : "No activities recorded yet."}
          </div>
        )}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4 text-sm dark:border-slate-700">
          <span>
            Showing {rows.length ? start + 1 : 0}–
            {Math.min(start + 8, rows.length)} of {rows.length}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous page"
              className={
                button + " border border-slate-200 dark:border-slate-600"
              }
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeft size={16} />
            </button>
            {current} / {pages}
            <button
              type="button"
              aria-label="Next page"
              className={
                button + " border border-slate-200 dark:border-slate-600"
              }
              disabled={current === pages}
              onClick={() => setPage(current + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </footer>
      </div>
      {selected && <Details row={selected} close={() => setSelected(null)} />}
    </section>
  );
}
