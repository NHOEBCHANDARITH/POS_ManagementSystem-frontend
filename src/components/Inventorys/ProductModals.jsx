import { useState } from "react";
import Modal from "./Modal";
import { CATEGORIES } from "../data/inventory";

const field =
  "h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20";

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-medium text-slate-600">{label}</label>
      {children}
    </div>
  );
}

export function EditProductModal({ product, onClose, onSave }) {
  const [form, setForm] = useState({
    name: product.name,
    sku: product.sku,
    category: product.category,
    qty: String(product.qty),
    reorderAt: String(product.reorderAt),
    price: String(product.price),
  });
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = () => {
    const qty = Number(form.qty);
    const reorderAt = Number(form.reorderAt);
    const price = Number(form.price);
    if (!form.name.trim() || !form.sku.trim()) return setError("Name and SKU are required.");
    if (![qty, reorderAt].every((n) => Number.isInteger(n) && n >= 0)) return setError("Quantity and reorder level must be whole numbers.");
    if (!(price >= 0) || form.price === "") return setError("Enter a valid price.");
    onSave(product.id, { name: form.name.trim(), sku: form.sku.trim(), category: form.category, qty, reorderAt, price });
    onClose();
  };

  return (
    <Modal title="Edit product" subtitle={product.sku} onClose={onClose}>
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <Field id="e-name" label="Product name">
            <input id="e-name" value={form.name} onChange={set("name")} className={field} />
          </Field>
        </div>
        <Field id="e-sku" label="SKU">
          <input id="e-sku" value={form.sku} onChange={set("sku")} className={`${field} font-mono`} />
        </Field>
        <Field id="e-cat" label="Category">
          <select id="e-cat" value={form.category} onChange={set("category")} className={field}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field id="e-qty" label="Stock qty">
          <input id="e-qty" type="number" min="0" value={form.qty} onChange={set("qty")} className={field} />
        </Field>
        <Field id="e-re" label="Reorder at">
          <input id="e-re" type="number" min="0" value={form.reorderAt} onChange={set("reorderAt")} className={field} />
        </Field>
        <div className="col-span-2">
          <Field id="e-price" label="Unit price (USD)">
            <input id="e-price" type="number" min="0" step="0.01" value={form.price} onChange={set("price")} className={field} />
          </Field>
        </div>
      </div>
      {error && <p className="mt-3 text-xs font-medium text-red-600">{error}</p>}
      <div className="mt-5 flex justify-end gap-2">
        <button onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</button>
        <button onClick={save} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark">Save</button>
      </div>
    </Modal>
  );
}

export function DeleteProductModal({ product, onClose, onConfirm }) {
  return (
    <Modal title="Delete product?" subtitle={`${product.name} · ${product.sku}`} onClose={onClose}>
      <p className="text-sm text-slate-600">
        This removes the SKU and its {product.qty} units on hand from inventory. This can't be undone.
      </p>
      <div className="mt-5 flex justify-end gap-2">
        <button onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</button>
        <button
          onClick={() => {
            onConfirm(product.id);
            onClose();
          }}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </Modal>
  );
}
