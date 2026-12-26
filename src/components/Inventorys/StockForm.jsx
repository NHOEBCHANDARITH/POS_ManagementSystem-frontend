import { useEffect, useRef, useState } from "react";
import { MOVEMENT_TYPES } from "../data/inventory";

const field =
  "h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20";
const label = "mb-1 block text-xs font-medium text-slate-600";

export default function StockForm({ products, onSubmit }) {
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [type, setType] = useState("in");
  const [qty, setQty] = useState("");
  const [note, setNote] = useState("");
  const [image, setImage] = useState(null); // object URL
  const [fileName, setFileName] = useState("");
  const [feedback, setFeedback] = useState(null);
  const fileRef = useRef(null);

  // Keep a valid selection if the selected product gets deleted.
  useEffect(() => {
    if (!products.some((p) => p.id === Number(productId))) setProductId(products[0]?.id ?? "");
  }, [products, productId]);

  useEffect(() => () => image && URL.revokeObjectURL(image), [image]);

  const pickFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
    setFileName(file.name);
  };

  const submit = (e) => {
    e.preventDefault();
    const res = onSubmit({ productId, type, qty: qty === "" ? NaN : Number(qty), image });
    setFeedback(res);
    if (res.ok) {
      setQty("");
      setNote("");
      setImage(null);
      setFileName("");
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-lg font-semibold">Stock In / Stock Out &amp; Adjustment</h2>
      <p className="text-xs text-slate-500">Record supplier deliveries, counter stock-outs, or manual inventory count adjustments</p>

      <form onSubmit={submit} noValidate className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)_88px_minmax(0,1.3fr)_auto_auto] lg:items-end">
        <div className="col-span-2 lg:col-span-1">
          <label htmlFor="product" className={label}>Product / SKU</label>
          <select id="product" value={productId} onChange={(e) => setProductId(e.target.value)} className={field}>
            {products.map((p) => (
              <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
            ))}
          </select>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="type" className={label}>Movement Type</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value)} className={field}>
            {MOVEMENT_TYPES.map((t) => (
              <option key={t.key} value={t.key}>{t.label}</option>
            ))}
          </select>
        </div>

        <div className="col-span-1">
          <label htmlFor="qty" className={label}>Qty</label>
          <input id="qty" type="number" min="0" step="1" inputMode="numeric" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="0" className={field} />
        </div>

        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="note" className={label}>Note</label>
          <input id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Restock / Audit" className={field} />
        </div>

        <div className="col-span-2 sm:col-span-1">
          <span className={label}>Product Image</span>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-slate-400">
              {image ? (
                <img src={image} alt="" className="h-full w-full object-cover" />
              ) : (
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3.5" width="14" height="13" rx="2" />
                  <circle cx="7.5" cy="8" r="1.2" />
                  <path d="m3.5 14 4-3.5 3 2.5 2.5-2 3.5 3" />
                </svg>
              )}
            </span>
            <input ref={fileRef} id="image" type="file" accept="image/*" onChange={pickFile} className="sr-only" />
            <label htmlFor="image" className="inline-flex h-10 min-w-0 cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium hover:bg-slate-50 focus-within:ring-2 focus-within:ring-brand/30">
              <span className="truncate">{fileName || "Choose File"}</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="col-span-2 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand/40 sm:col-span-1"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3 3 6l3 3M3 6h11M14 17l3-3-3-3M17 14H6" />
          </svg>
          Update Stock
        </button>
      </form>

      {feedback && (
        <p role="status" className={`mt-3 text-xs font-medium ${feedback.ok ? "text-emerald-700" : "text-red-600"}`}>
          {feedback.message}
        </p>
      )}
    </section>
  );
}
