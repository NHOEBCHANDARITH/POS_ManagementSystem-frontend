import { useState } from "react";
import { field, primary, button } from "../../data/catalog";
import Modal from "./Modal";
export function EditProductModal({ product: p, categories, commit, onClose }) {
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    const data = { ...p, ...Object.fromEntries(new FormData(e.currentTarget)) };
    for (const key of ["price", "stock", "lowStockThreshold"])
      data[key] = Number(data[key]);
    const msg = commit(p, "edit", data);
    if (msg) setError(msg);
    else onClose();
  }
  return (
    <Modal title="Edit product" onClose={onClose}>
      <form
        className="grid grid-cols-2 gap-4 text-sm font-medium"
        onSubmit={submit}
      >
        {[
          ["name", "Product name"],
          ["sku", "SKU"],
          ["price", "Price ($)"],
          ["stock", "Stock quantity"],
          ["lowStockThreshold", "Reorder at"],
        ].map(([key, label], i) => (
          <label key={key} className={i === 0 ? "col-span-2" : ""}>
            {label}
            <input
              required
              name={key}
              type={i < 2 ? "text" : "number"}
              min="0"
              step={key === "price" ? "0.01" : 1}
              defaultValue={p[key]}
              className={field + " mt-1"}
            />
          </label>
        ))}
        <label className="col-span-2">
          Category
          <select
            className={field + " mt-1"}
            required
            name="categoryId"
            defaultValue={p.categoryId}
          >
            {categories
              .filter((c) => c.active || String(c.id) === String(p.categoryId))
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                  {!c.active ? " (inactive)" : ""}
                </option>
              ))}
          </select>
        </label>
        {error && (
          <p role="alert" className="col-span-2 text-red-600">
            {error}
          </p>
        )}
        <div className="col-span-2 flex justify-end gap-2">
          <button type="button" className={button + " px-4"} onClick={onClose}>
            Cancel
          </button>
          <button className={primary}>Save changes</button>
        </div>
      </form>
    </Modal>
  );
}
export function DeleteProductModal({ product, commit, onClose }) {
  const [error, setError] = useState("");
  return (
    <Modal title="Delete product?" onClose={onClose}>
      <p>
        This removes <b>{product.name}</b> ({product.sku}) and its{" "}
        {product.stock} units from both Products and Inventory. This cannot be
        undone.
      </p>
      {error && <p role="alert">{error}</p>}
      <div className="mt-5 flex justify-end gap-3">
        <button className={button + " px-4"} onClick={onClose}>
          Cancel
        </button>
        <button
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
          onClick={() => {
            const msg = commit(product, "delete");
            if (msg) setError(msg);
            else onClose();
          }}
        >
          Delete product
        </button>
      </div>
    </Modal>
  );
}
