import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ChevronDown,
  CircleDollarSign,
  ReceiptText,
  RefreshCw,
  ShoppingBag,
  ShoppingCart,
  Wallet,
} from "lucide-react";
import SummaryCard from "../../components/Dashboard/SummaryCard";
import ProductSummary from "../../components/Dashboard/ProductSummary";
import RecentTransactions from "../../components/Dashboard/RecentTransactions";
import LowStockAlerts from "../../components/Dashboard/LowStockAlerts";
import {
  addDays,
  chartSeries,
  dateLabel,
  inputDate,
  money,
  number,
  periodBounds,
  sampleTransactions,
  totals,
} from "../../data/dashboardData";

const SalesChart = lazy(() => import("../../components/Dashboard/SalesChart"));

const periods = ["Today", "This Week", "This Month", "This Year", "Custom Date Range"];
const inputClass =
  "min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700";

export default function Dashboard({ expanded, onExpand, onNavigate, onDetails }) {
  const [now, setNow] = useState(() => new Date());
  const [period, setPeriod] = useState("This Month");
  const [grouping, setGrouping] = useState("Daily");
  const [custom, setCustom] = useState(() => ({
    start: inputDate(new Date(new Date().getFullYear(), new Date().getMonth(), 1)),
    end: inputDate(new Date()),
  }));
  const [refreshNotice, setRefreshNotice] = useState("");
  const valid = Boolean(custom.start && custom.end && custom.start <= custom.end);
  const records = useMemo(() => sampleTransactions(now), [now]);
  const [start, end] = useMemo(() => periodBounds(period, now, custom), [period, now, custom]);
  const previousStart = useMemo(() => addDays(start, -Math.round((end - start) / 86400000)), [start, end]);
  const rows = useMemo(() => records.filter((row) => row.date >= start && row.date < end), [records, start, end]);
  const current = useMemo(() => totals(rows), [rows]);
  const previous = useMemo(() => totals(records.filter((row) => row.date >= previousStart && row.date < start)), [records, previousStart, start]);
  const series = useMemo(() => chartSeries(rows, start, end, grouping), [rows, start, end, grouping]);
  const periodLabel = `${dateLabel.format(start)}${+start === +addDays(end, -1) ? "" : ` – ${dateLabel.format(addDays(end, -1))}`}, ${addDays(end, -1).getFullYear()}`;
  const metrics = [
    {
      label: "Total Revenue",
      key: "revenue",
      icon: CircleDollarSign,
      color: "blue",
      format: money,
    },
    { label: "Total Sales", key: "sales", icon: ReceiptText, color: "teal", format: number },
    {
      label: "Total Orders",
      key: "orders",
      icon: ShoppingBag,
      color: "violet",
      format: number,
      caption: periodLabel,
    },
    { label: "Average Order Value", key: "average", icon: Wallet, color: "orange", format: money },
  ];
  useEffect(() => {
    if (!refreshNotice) return;
    const timer = setTimeout(() => setRefreshNotice(""), 3000);
    return () => clearTimeout(timer);
  }, [refreshNotice]);
  return (
    <main
      id="dashboard"
      tabIndex={-1}
      className="mx-auto max-w-[1720px] space-y-5 px-4 py-6 sm:px-6 xl:px-8 xl:py-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-[0.13em] text-blue-700 uppercase">
            <span className="size-1.5 rounded-full bg-blue-600" aria-hidden="true" /> Store overview
          </div>
          <h1 className="text-[32px] leading-tight font-bold tracking-[-0.045em] sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Overview of your store performance and activities.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 hidden text-sm text-slate-600 xl:inline">{periodLabel}</span>
          <div className="relative">
            <CalendarDays
              size={17}
              className="pointer-events-none absolute top-3.5 left-3 text-slate-500"
            />
            <select
              aria-label="Date range"
              value={period}
              onChange={(event) => {
                setPeriod(event.target.value);
                setGrouping(event.target.value === "This Year" ? "Monthly" : "Daily");
              }}
              className={`${inputClass} appearance-none pr-8 pl-9 hover:border-slate-300`}
            >
              {periods.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown
              size={15}
              className="pointer-events-none absolute top-3.5 right-2.5 text-slate-500"
            />
          </div>
          <button
            onClick={() => {
              setNow(new Date());
              setRefreshNotice("Sample data refreshed.");
            }}
            aria-label="Refresh dashboard"
            title="Refresh dashboard"
            className={`${inputClass} grid w-11 place-items-center px-0 hover:bg-blue-50 hover:text-blue-700`}
          >
            <RefreshCw size={17} />
          </button>
          <span role="status" className={refreshNotice ? "text-sm text-blue-700" : "sr-only"}>
            {refreshNotice}
          </span>
        </div>
      </div>
      {period === "Custom Date Range" && (
        <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-4">
          {["start", "end"].map((field) => (
            <label key={field} className="grid gap-1 text-sm font-medium capitalize text-slate-700">
              {field} date
              <input
                type="date"
                value={custom[field]}
                max={inputDate(now)}
                className={inputClass}
                onChange={(event) => setCustom({ ...custom, [field]: event.target.value })}
              />
            </label>
          ))}
          {!valid && (
            <span role="alert" className="text-sm text-red-700">
              Choose a valid start and end date. Showing today until then.
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 xl:gap-4">
        {metrics.map(({ key, ...metric }) => (
          <SummaryCard
            key={key}
            {...metric}
            value={metric.format.format(current[key])}
            current={current[key]}
            previous={previous[key]}
          />
        ))}
      </div>
      <ProductSummary />
      <div
        id="sales-charts"
        tabIndex={-1}
        className="grid scroll-mt-20 gap-4 xl:grid-cols-[1.6fr_1fr]"
      >
        <Suspense fallback={<div className="h-[278px] animate-pulse rounded-xl border border-slate-200 bg-white" aria-label="Loading charts" />}>
          <SalesChart revenue series={series} grouping={grouping} onGrouping={setGrouping} />
          <SalesChart series={series} />
        </Suspense>
      </div>
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,2.35fr)_minmax(290px,1fr)]">
        <RecentTransactions
          rows={rows}
          expanded={expanded}
          onExpand={onExpand}
          onDetails={onDetails}
        />
        <LowStockAlerts />
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-base font-semibold tracking-tight">Quick Actions</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            ["New Sale", "POS Checkout", ShoppingCart],
            ["View Sales History", "Sales History", ReceiptText],
            ["View Sales Report", "Sales Report", BarChart3],
          ].map(([label, target, Icon], index) => (
            <button
              key={label}
              onClick={() => onNavigate(target)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm font-semibold ${index === 0 ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}
            >
              <Icon size={17} aria-hidden="true" />
              {label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>
      <p className="pb-2 text-sm text-slate-600">Dashboard preview · Sample data only</p>
    </main>
  );
}
