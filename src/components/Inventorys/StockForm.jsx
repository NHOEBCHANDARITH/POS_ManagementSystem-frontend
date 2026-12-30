import { useState } from "react";
import { ImagePlus, ArrowRight } from "lucide-react";
import { field, button, primary } from "../../data/catalog";
import { MOVEMENT_TYPES, muted } from "../../data/inventory";
import { nextStock } from "../../hooks/useInventory";
import Modal from "./Modal";

async function resize(file) {
  if (
    !["image/png", "image/webp", "image/jpeg"].includes(file.type) ||
    file.size > 5242880
  )
    throw Error();
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 400 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas
      .getContext("2d")
      .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/webp", 0.84);
  } finally {
    bitmap.close();
  }
}
export default function StockForm({ products, product, onClose, commit }) {
  const [p, setProduct] = useState(product);
  const [mode, setMode] = useState("in");
  const [qty, setQty] = useState("");
  const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const after = nextStock(p.stock, mode, Number(qty));
  async function upload(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    setImage("");
    try {
      setImage(await resize(file));
    } catch {
      setError("Choose a valid JPG, PNG or WEBP file up to 5 MB.");
    } finally {
      setBusy(false);
    }
  }
  async function save(e) {
    e.preventDefault();
    if (busy || qty === "") return;
    const msg = await commit(p, mode, {
      qty: Number(qty),
      note: e.currentTarget.elements.note.value.trim(),
      image,
    });
    if (msg) setError(msg);
    else onClose();
  }
  return (
    <Modal title="Update stock" onClose={onClose}>
      <form onSubmit={save} className="space-y-4 text-sm font-medium">
        <label className="block">
          Product / SKU
          <select
            disabled={busy}
            className={field + " mt-1"}
            value={p.id}
            onChange={(e) => {
              setProduct(
                products.find((row) => String(row.id) === e.target.value),
              );
              setImage("");
              setQty("");
              setError("");
            }}
          >
            {products.map((row) => (
              <option value={row.id} key={row.id}>
                {row.name} · {row.sku}
              </option>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
          {Object.entries(MOVEMENT_TYPES).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === mode}
              className={
                "rounded-lg py-2 text-xs font-semibold sm:text-sm " +
                (key === mode
                  ? "bg-white text-blue-700 shadow-sm dark:bg-slate-700 dark:text-blue-300"
                  : muted)
              }
              onClick={() => {
                setMode(key);
                setError("");
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 items-end gap-3">
          <label>
            {mode === "adjust" ? "Counted stock" : "Quantity"}
            <input
              type="number"
              required
              min={mode === "adjust" ? 0 : 1}
              step="1"
              value={qty}
              onChange={(e) => {
                setQty(e.target.value);
                setError("");
              }}
              placeholder="0"
              className={field + " mt-1"}
            />
          </label>
          <div>
            <p className={"mb-1 text-xs " + muted}>Before / After</p>
            <div className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-50 text-blue-800">
              {p.stock}
              <ArrowRight size={16} />
              <b className={after < 0 ? "text-red-600" : ""}>
                {qty === "" ? "—" : after}
              </b>
            </div>
          </div>
        </div>
        <label className="block">
          Note
          <input
            name="note"
            key={p.id}
            maxLength={180}
            className={field + " mt-1"}
            placeholder="Supplier delivery, stock count…"
          />
        </label>
        <div className="flex items-center gap-3">
          <label
            className={
              button + " cursor-pointer gap-2 px-3 focus-within:ring-2"
            }
          >
            <ImagePlus size={16} />
            {busy ? "Processing…" : "Product image"}
            <input
              type="file"
              disabled={busy}
              className="sr-only"
              accept="image/png,image/jpeg,image/webp"
              onChange={upload}
            />
          </label>
          {image ? (
            <>
              <img
                className="size-10 object-contain"
                alt="New product"
                src={image}
              />
              <button type="button" onClick={() => setImage("")}>
                Undo
              </button>
            </>
          ) : (
            <small className={muted}>Optional · 5 MB max</small>
          )}
        </div>
        {error && (
          <p role="alert" className="text-rose-600">
            {error}
          </p>
        )}
        <footer className="flex justify-end gap-3">
          <button type="button" className={button + " px-4"} onClick={onClose}>
            Cancel
          </button>
          <button disabled={busy} className={primary}>
            Save movement
          </button>
        </footer>
      </form>
    </Modal>
  );
}
