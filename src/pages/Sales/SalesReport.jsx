import {
  BarChart3,
  Banknote,
  Boxes,
  CalendarDays,
  Download,
  FileSpreadsheet,
  Percent,
  ReceiptText,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useMemo } from "react";
import StatCard from "../../components/POS/StatCard.jsx";
import { products, revenueTrend } from "../../data/sampleData.js";

const colors = ["#2563eb", "#60a5fa", "#0f172a", "#94a3b8"];

export default function SalesReport({ transactions }) {
  const report = useMemo(() => {
    const paymentTotals = new Map(["Card", "Cash", "KHQR", "E-wallet"].map((name) => [name, 0]));
    const categoryTotals = new Map(["Laptops", "Monitors", "Headphones", "Storage", "Keyboards"].map((name) => [name, 0]));
    const totals = { revenue: 0, orders: 0, items: 0, discounts: 0, taxes: 0 };

    for (const transaction of transactions) {
      if (categoryTotals.has(transaction.category)) {
        categoryTotals.set(transaction.category, categoryTotals.get(transaction.category) + transaction.total);
      }
      if (transaction.status !== "Completed") continue;
      totals.revenue += transaction.total;
      totals.orders += 1;
      totals.items += transaction.items;
      totals.discounts += transaction.discount;
      totals.taxes += transaction.tax;
      if (paymentTotals.has(transaction.payment)) {
        paymentTotals.set(transaction.payment, paymentTotals.get(transaction.payment) + transaction.total);
      }
    }

    return {
      ...totals,
      payments: [...paymentTotals].map(([name, value]) => ({ name, value })),
      categories: [...categoryTotals].map(([name, sales]) => ({ name, sales })),
    };
  }, [transactions]);
  const { revenue, orders, items, discounts, taxes, payments, categories } = report;
  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Sales report</h2>
          <p className="mt-1 text-xs text-slate-500">
            Track revenue, products, payment methods, and performance.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600">
            <FileSpreadsheet size={15} /> Excel
          </button>
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-3 text-xs font-bold text-white">
            <Download size={15} /> PDF
          </button>
        </div>
      </div>
      <div className="mb-5 flex gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-white p-1">
        {["Today", "This Week", "This Month", "This Year"].map((period) => (
          <button
            key={period}
            className={`shrink-0 rounded-md px-4 py-2 text-xs font-bold ${period === "This Week" ? "bg-blue-600 text-white" : "text-slate-500"}`}
          >
            {period}
          </button>
        ))}
        <button className="ml-auto inline-flex shrink-0 items-center gap-2 px-3 text-xs font-bold text-slate-500">
          <CalendarDays size={14} /> Custom
        </button>
      </div>
      <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        <StatCard
          label="Total revenue"
          value={`$${revenue.toFixed(0)}`}
          icon={Banknote}
          change="+12.8%"
          tone="green"
        />
        <StatCard label="Total orders" value={orders} icon={ReceiptText} change="+8.4%" />
        <StatCard
          label="Average order"
          value={`$${orders ? (revenue / orders).toFixed(0) : 0}`}
          icon={BarChart3}
          change="+4.1%"
        />
        <StatCard label="Items sold" value={items} icon={Boxes} change="+16.2%" />
        <StatCard
          label="Discounts"
          value={`$${discounts.toFixed(0)}`}
          icon={Percent}
          tone="orange"
        />
        <StatCard label="Tax collected" value={`$${taxes.toFixed(0)}`} icon={Banknote} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.6fr_.7fr]">
        <Chart title="Revenue trend" subtitle="Daily sales over the selected period">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Chart>
        <Chart title="Payment methods" subtitle="Revenue distribution">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={payments}
                dataKey="value"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {payments.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2">
            {payments.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2 text-[10px]">
                <i className="h-2 w-2 rounded-full" style={{ background: colors[index] }} />
                <span className="flex-1 text-slate-500">{entry.name}</span>
                <strong>{revenue ? Math.round((entry.value / revenue) * 100) : 0}%</strong>
              </div>
            ))}
          </div>
        </Chart>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Chart title="Top-selling products" subtitle="Units sold this week">
          <div className="space-y-4">
            {products.slice(0, 5).map((product, index) => (
              <div key={product.id} className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-300">0{index + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-xs">
                    <strong className="text-slate-700">{product.name}</strong>
                    <span className="text-slate-400">{38 - index * 5} units</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{ width: `${90 - index * 12}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Chart>
        <Chart title="Sales by category" subtitle="Revenue by product category">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={categories} layout="vertical">
              <CartesianGrid horizontal={false} stroke="#eef2f7" />
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                axisLine={false}
                tickLine={false}
                width={80}
                tick={{ fontSize: 10 }}
              />
              <Tooltip />
              <Bar dataKey="sales" fill="#2563eb" radius={[0, 4, 4, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </Chart>
      </div>
    </section>
  );
}

function Chart({ title, subtitle, children }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="mt-1 text-[10px] text-slate-400">{subtitle}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}
