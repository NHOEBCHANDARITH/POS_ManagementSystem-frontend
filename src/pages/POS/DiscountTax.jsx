import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import OrderSummary from "../../components/POS/OrderSummary.jsx";

export default function DiscountTax({ cart, totals, adjustments, setAdjustments }) {
  return (
    <section>
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-950">Discount & tax</h2>
        <p className="mt-1 text-xs text-slate-500">
          Configure authorized promotions and tax treatment for this order.
        </p>
      </div>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900">Order discount</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Apply a percentage or fixed promotional adjustment.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
                <ShieldCheck size={14} /> Manager authorized
              </span>
            </div>
            <label className="mt-6 block text-xs font-bold text-slate-600">Discount type</label>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {["percentage", "fixed"].map((type) => (
                <button
                  key={type}
                  onClick={() => setAdjustments((current) => ({ ...current, type }))}
                  className={`h-11 rounded-lg border text-xs font-bold capitalize ${adjustments.type === type ? "border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600" : "border-slate-200 text-slate-600"}`}
                >
                  {type === "fixed" ? "Fixed amount ($)" : "Percentage (%)"}
                </button>
              ))}
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label>
                <span className="mb-2 block text-xs font-bold text-slate-600">Discount value</span>
                <input
                  type="number"
                  value={adjustments.value}
                  onChange={(event) =>
                    setAdjustments((current) => ({ ...current, value: event.target.value }))
                  }
                  className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-500"
                />
              </label>
              <label>
                <span className="mb-2 block text-xs font-bold text-slate-600">Promotion code</span>
                <div className="flex">
                  <input
                    value={adjustments.code}
                    onChange={(event) =>
                      setAdjustments((current) => ({ ...current, code: event.target.value }))
                    }
                    className="h-11 min-w-0 flex-1 rounded-l-lg border border-slate-200 px-3 text-sm outline-none"
                  />
                  <button className="rounded-r-lg bg-slate-950 px-4 text-xs font-bold text-white">
                    Apply
                  </button>
                </div>
              </label>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-slate-900">Tax configuration</h3>
            <p className="mt-1 text-xs text-slate-500">
              Tax is calculated only on products marked as taxable.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-5 rounded-lg bg-slate-50 p-4">
              <div>
                <strong className="flex items-center gap-2 text-sm text-slate-800">
                  <CheckCircle2 size={16} className="text-emerald-600" />{" "}
                  {cart.filter((item) => item.taxable).length} taxable products
                </strong>
                <p className="mt-1 pl-6 text-[10px] text-slate-400">
                  Exempt products are excluded automatically.
                </p>
              </div>
              <label>
                <span className="mb-1 block text-[10px] font-bold text-slate-500">
                  Tax rate (%)
                </span>
                <input
                  type="number"
                  value={adjustments.taxRate}
                  onChange={(event) =>
                    setAdjustments((current) => ({ ...current, taxRate: event.target.value }))
                  }
                  className="h-10 w-28 rounded-lg border border-slate-200 bg-white px-3 text-sm font-bold outline-none"
                />
              </label>
            </div>
          </div>
        </div>
        <aside className="sticky top-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-900">Final order summary</h3>
          <p className="mt-1 text-xs text-slate-500">Confirm adjustments before payment.</p>
          <OrderSummary {...totals} />
          <div className="mt-5 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700">
            Customer saves <strong>${totals.discount.toFixed(2)}</strong> on this order.
          </div>
          <Link
            to="/payment"
            className="mt-5 flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 text-xs font-bold text-white hover:bg-blue-700"
          >
            Continue to payment <ArrowRight size={16} />
          </Link>
        </aside>
      </div>
    </section>
  );
}
