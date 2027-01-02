import {
  Banknote,
  Check,
  CheckCircle2,
  CreditCard,
  Download,
  Plus,
  Printer,
  QrCode,
  Smartphone,
} from "lucide-react";
import { useState } from "react";
import OrderSummary from "../../components/POS/OrderSummary.jsx";

const methods = [
  { name: "Cash", icon: Banknote },
  { name: "Card", icon: CreditCard },
  { name: "KHQR", icon: QrCode },
  { name: "E-wallet", icon: Smartphone },
];

export default function PaymentReceipt({ cart, totals, receipt, completeSale, newSale }) {
  const [method, setMethod] = useState("Cash");
  const [received, setReceived] = useState("");
  const [reference, setReference] = useState("TXN-88429103");
  if (receipt) {
    return <Receipt receipt={receipt} cart={receipt.products} onNewSale={newSale} />;
  }

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-950">Payment & receipt</h2>
        <p className="mt-1 text-xs text-slate-500">
          Collect payment and issue a receipt for the current order.
        </p>
      </div>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex justify-between">
            <div>
              <h3 className="font-bold text-slate-900">Payment method</h3>
              <p className="mt-1 text-xs text-slate-500">Choose how the customer will pay.</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400">Amount due</span>
              <strong className="block text-2xl text-slate-950">${totals.total.toFixed(2)}</strong>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {methods.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => setMethod(name)}
                className={`flex h-24 flex-col items-center justify-center gap-2 rounded-lg border text-xs font-bold ${method === name ? "border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600" : "border-slate-200 text-slate-500"}`}
              >
                <Icon size={23} />
                {name}
              </button>
            ))}
          </div>
          {method === "Cash" ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label>
                <span className="mb-2 block text-xs font-bold text-slate-600">Amount received</span>
                <input
                  autoFocus
                  type="number"
                  value={received}
                  onChange={(event) => setReceived(event.target.value)}
                  className="h-12 w-full rounded-lg border border-slate-200 px-4 text-lg font-bold outline-none focus:border-blue-500"
                  placeholder={totals.total.toFixed(2)}
                />
              </label>
              <div className="rounded-lg bg-emerald-50 p-4">
                <span className="text-[10px] font-bold text-emerald-700">Change due</span>
                <strong className="block text-2xl text-emerald-800">
                  ${Math.max(0, Number(received || 0) - totals.total).toFixed(2)}
                </strong>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label>
                <span className="mb-2 block text-xs font-bold text-slate-600">
                  Transaction reference
                </span>
                <input
                  value={reference}
                  onChange={(event) => setReference(event.target.value)}
                  className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none"
                />
              </label>
              <div className="flex items-center gap-3 rounded-lg bg-emerald-50 p-4">
                <i className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
                <div>
                  <strong className="text-xs text-emerald-800">Terminal ready</strong>
                  <p className="text-[10px] text-emerald-600">Waiting for authorization</p>
                </div>
              </div>
            </div>
          )}
          <button
            disabled={!cart.length || (method === "Cash" && Number(received) < totals.total)}
            onClick={() => completeSale(method, method === "Cash" ? null : reference)}
            className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-sm font-bold text-white hover:bg-blue-700 disabled:bg-slate-300"
          >
            <CheckCircle2 size={18} /> Confirm ${totals.total.toFixed(2)} payment
          </button>
        </div>
        <aside className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-900">Order summary</h3>
          <div className="mt-4 space-y-3 border-b border-slate-100 pb-4">
            {cart.map((item) => (
              <div key={item.cartKey} className="flex justify-between gap-4 text-xs text-slate-500">
                <span>
                  {item.qty} × {item.name}
                </span>
                <strong className="text-slate-700">${(item.qty * item.price).toFixed(2)}</strong>
              </div>
            ))}
          </div>
          <OrderSummary {...totals} compact />
        </aside>
      </div>
    </section>
  );
}

function Receipt({ receipt, cart, onNewSale }) {
  return (
    <section>
      <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-600 text-white ring-8 ring-emerald-100">
          <Check size={27} />
        </span>
        <h2 className="mt-5 text-xl font-bold text-emerald-950">Payment successful</h2>
        <p className="mt-1 text-xs text-emerald-700">
          Transaction {receipt.id} is now available in Sales History and Sales Report.
        </p>
      </div>
      <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
        <div className="border-b border-dashed border-slate-300 pb-5 text-center">
          <h3 className="font-extrabold tracking-wider text-slate-950">SALES RECEIPT</h3>
          <p className="mt-1 text-[10px] text-slate-400">Computer & Technology Retail</p>
        </div>
        <div className="grid grid-cols-2 gap-4 border-b border-dashed border-slate-300 py-5 text-xs">
          <div>
            <span className="text-slate-400">Receipt</span>
            <strong className="block text-slate-800">{receipt.id}</strong>
          </div>
          <div>
            <span className="text-slate-400">Cashier</span>
            <strong className="block text-slate-800">{receipt.cashier}</strong>
          </div>
          <div>
            <span className="text-slate-400">Customer</span>
            <strong className="block text-slate-800">{receipt.customer}</strong>
          </div>
          <div>
            <span className="text-slate-400">Payment</span>
            <strong className="block text-slate-800">{receipt.payment}</strong>
          </div>
        </div>
        <div className="space-y-3 border-b border-dashed border-slate-300 py-5">
          {cart.map((item) => (
            <div key={item.cartKey} className="flex justify-between text-xs">
              <span className="text-slate-600">
                {item.qty} × {item.name}
              </span>
              <strong>${(item.price * item.qty).toFixed(2)}</strong>
            </div>
          ))}
        </div>
        <OrderSummary {...receipt} compact />
        <div className="mt-6 grid grid-cols-3 gap-2">
          <button className="flex h-10 items-center justify-center gap-1 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600">
            <Printer size={15} /> Print
          </button>
          <button className="flex h-10 items-center justify-center gap-1 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600">
            <Download size={15} /> Download
          </button>
          <button
            onClick={onNewSale}
            className="flex h-10 items-center justify-center gap-1 rounded-lg bg-blue-600 text-[10px] font-bold text-white"
          >
            <Plus size={15} /> New sale
          </button>
        </div>
      </div>
    </section>
  );
}
