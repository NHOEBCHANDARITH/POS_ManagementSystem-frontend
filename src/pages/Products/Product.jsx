import { useState, useEffect, useRef, useMemo } from "react";
import {
  Package,
  TriangleAlert,
  PackageX,
  ArrowDownLeft,
  ArrowUpRight,
  CircleCheck,
  Plus,
  Search,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
  CloudUpload,
  Check,
} from "lucide-react";
import Swal from "sweetalert2";
import CatalogSkeleton from "../../components/common/CatalogSkeleton";

import {
  useCatalog,
  pageSize,
  panel,
  field,
  primary,
  button,
} from "../../data/catalog";
import { getCurrentUser } from "../../services/authService";
import { createProduct, deleteProduct, updateProduct, apiErrorMessage } from "../../services/productService";
import { adjustInventory } from "../../services/inventoryService";

const levels = ["In stock", "Low stock", "Out of stock"];
const badges = [
  "bg-emerald-100 text-emerald-800",
  "bg-amber-100 text-amber-800",
  "bg-rose-100 text-rose-700",
];
const level = (p) =>
  p.stock === 0 ? 2 : p.stock <= p.lowStockThreshold ? 1 : 0;

export default function Product() {
  const { products, categories, error, loading, loaded, reload } = useCatalog();
  const role = String(getCurrentUser()?.role || "").toLowerCase();
  const canManage = role === "admin" || role === "manager";
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(""), 2600);
      return () => clearTimeout(t);
    }
  }, [notice]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const byId = useMemo(() => new Map(categories.map((category) => [String(category.id), category])), [categories]);
  const stats = useMemo(() => {
    const counts = [0, 0, 0];
    for (const product of products) counts[level(product)] += 1;
    return [
      ["Total Products", products.length, Package, "bg-blue-100 text-blue-600"],
      ...levels.map((label, index) => [
        label,
        counts[index],
        [CircleCheck, TriangleAlert, PackageX][index],
        badges[index],
      ]),
    ];
  }, [products]);
  const term = search.trim().toLowerCase();
  const filtered = useMemo(() => products.filter((product) =>
    (!filter || String(product.categoryId) === filter) &&
    (status === "all" || level(product) === Number(status)) &&
    [product.name, product.sku].some((value) => value.toLowerCase().includes(term)),
  ), [products, filter, status, term]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const start = (current - 1) * pageSize;
  const rows = filtered.slice(start, start + pageSize);

  if (loading) return <CatalogSkeleton label="Loading products" />;
  if (error && !loaded)
    return <p role="alert">{apiErrorMessage(error, "Could not load products and categories.")}</p>;

  async function save(data) {
    try {
      const id = editing.item?.id;
      const existing = products.find((p) => String(p.id) === String(id));
      const cat = categories.find((c) => String(c.id) === String(data.categoryId));
      if (!cat || (!cat.active && existing?.categoryId !== cat.id))
        throw new Error("Choose an active category.");
      if (editing.mode === "in" || editing.mode === "out") {
        const delta = Number(data.stock) - Number(existing?.stock ?? 0);
        if (delta) await adjustInventory({ product_id: id, quantity: delta, reason: `Product page stock ${editing.mode}`, notes: "Stock update" });
      } else if (existing) {
        const stockDelta = Number(data.stock) - Number(existing.stock);
        const productData = { ...data };
        delete productData.stock;
        delete productData.stock_qty;
        await updateProduct(id, productData);
        if (stockDelta) await adjustInventory({ product_id: id, quantity: stockDelta, reason: "Product stock edit", notes: "Product details form" });
      } else {
        await createProduct(data);
      }
      await reload();
      if (!existing) { setPage(1); setFilter(""); setSearch(""); setStatus("all"); }
      setEditing(null);
      setNotice(editing.mode === "product" ? "Product saved" : "Stock updated");
      return "";
    } catch (err) {
      return apiErrorMessage(err, "Unable to save product.");
    }
  }
  async function remove(item) {
    const dark = document.documentElement.classList.contains("dark");
    const result = await Swal.fire({
      background: dark ? "#1e293b" : "#fff",
      color: dark ? "#fff" : "#0f172a",
      title: "Delete product?",
      text: item.name + " will be removed.",
      icon: "warning",
      showCancelButton: true,
      focusCancel: true,
      confirmButtonColor: "#dc2626",
      confirmButtonText: "Delete",
    });
    if (result.isConfirmed) {
      try {
        await deleteProduct(item.id);
        await reload();
        setNotice("Product deleted");
      } catch (err) {
        Swal.fire({ icon: "error", title: "Unable to save changes", text: apiErrorMessage(err) });
      }
    }
  }
  const canCreate = categories.some((c) => c.active);
  return (
    <section className="min-w-0 space-y-5 text-slate-900 dark:text-slate-100">
      {error && <p role="alert" className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">Could not refresh products. Showing the last loaded results. {apiErrorMessage(error)}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Products
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage your products and stock levels.
          </p>
        </div>
        {canManage && <button
          disabled={!canCreate}
          onClick={() => setEditing({ mode: "product" })}
          className={primary}
        >
          <Plus size={19} />
          New Product
        </button>}
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
        {stats.map(([label, count, Icon, color]) => (
          <div
            key={label}
            className={
              panel +
              " flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
            }
          >
            <span
              className={
                "grid size-9 shrink-0 place-items-center rounded-xl sm:size-12 " +
                color
              }
            >
              <Icon />
            </span>
            <div>
              <p className="text-xs text-slate-600 sm:text-sm dark:text-slate-300">
                {label}
              </p>
              <strong className="text-2xl sm:text-3xl">{count}</strong>
            </div>
          </div>
        ))}
      </div>
      <div className={panel + " overflow-hidden"}>
        <div className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
          <h2 className="mr-auto w-full text-lg font-bold md:w-auto">
            Product List
          </h2>
          <div className="relative min-w-36 flex-1 md:max-w-xs">
            <Search
              size={18}
              className="absolute top-3 left-3 text-slate-400"
            />
            <input
              type="search"
              aria-label="Search name or SKU"
              className={field + " pl-10"}
              placeholder="Search name or SKU..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <select
            aria-label="Filter by category"
            className={field + " w-auto! max-w-full"}
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            className={field + " w-auto!"}
            aria-label="Filter by status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All statuses</option>

            {levels.map((label, i) => (
              <option key={label} value={i}>
                {label}
              </option>
            ))}
          </select>
        </div>
        {!canCreate && (
          <p className="px-5 pb-4 text-sm">
            Create or activate a category on the Categories page first.
          </p>
        )}
        <div className="overflow-x-auto px-4">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                {[
                  "Product",
                  "Category",
                  "Price",
                  "Stock",
                  "Status",

                  "Actions",
                ].map((title) => (
                  <th
                    key={title}
                    className="px-3 py-3 font-semibold last:text-right"
                  >
                    {title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {rows.map((item) => {
                const cat = byId.get(String(item.categoryId));
                const state = level(item);
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-blue-50/50 dark:hover:bg-slate-700/50"
                  >
                    <th scope="row" className="px-3 py-3 font-semibold">
                      <div className="flex items-center gap-3">
                        {item.image ? (
                          <img
                            className="h-10 w-12 rounded-lg object-contain"
                            src={item.image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <span className="grid h-10 w-12 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                            <Package size={23} />
                          </span>
                        )}
                        <span className="max-w-56 break-words">
                          {item.name}
                          <small className="block font-normal text-slate-500 dark:text-slate-400">
                            {item.sku}
                          </small>
                        </span>
                      </div>
                    </th>

                    <td className="px-3">
                      {cat?.name ?? "Unassigned"}
                      {cat && !cat.active && (
                        <small className="block">Inactive</small>
                      )}
                    </td>
                    <td className="px-3">${item.price.toFixed(2)}</td>
                    <td className="px-3">
                      {item.stock}
                      <small className="block text-slate-500 dark:text-slate-400">
                        Min {item.lowStockThreshold}
                      </small>
                    </td>
                    <td className="px-3">
                      <span
                        className={
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap " +
                          badges[state]
                        }
                      >
                        <span className="size-1.5 rounded-full bg-current" />
                        {levels[state]}
                      </span>
                    </td>
                    <td className="px-3">
                      <div className="flex justify-end gap-2">
                        {!canManage && <span className="text-xs text-slate-400">View only</span>}
                        {canManage && <>
                        {["in", "out"].map((mode) => (
                          <button
                            key={mode}
                            aria-label={"Stock " + mode + " " + item.name}
                            disabled={mode === "out" && !item.stock}
                            className={button + " gap-1 px-2 text-xs"}
                            onClick={() => setEditing({ mode, item })}
                          >
                            {mode === "in" ? (
                              <>
                                <ArrowDownLeft
                                  size={15}
                                  className="text-emerald-600"
                                />
                                In
                              </>
                            ) : (
                              <>
                                <ArrowUpRight
                                  size={15}
                                  className="text-orange-500"
                                />
                                Out
                              </>
                            )}
                          </button>
                        ))}
                        <button
                          aria-label={"Edit " + item.name}
                          onClick={() => setEditing({ mode: "product", item })}
                          className={
                            button + " text-blue-600 dark:text-blue-400"
                          }
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          aria-label={"Delete " + item.name}
                          onClick={() => remove(item)}
                          className={button + " text-red-500"}
                        >
                          <Trash2 size={16} />
                        </button>
                        </>}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {!rows.length && (
          <p className="py-12 text-center text-sm">No products found.</p>
        )}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4 text-sm dark:border-slate-700">
          <span>
            Showing {rows.length ? start + 1 : 0}–{start + rows.length} of{" "}
            {filtered.length}
          </span>
          <div className="flex gap-2">
            <button
              className={button}
              aria-label="Previous page"
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeft size={17} />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1)
              .filter((n) => Math.abs(n - current) <= 2)
              .map((n) => (
                <button
                  key={n}
                  aria-current={n === current ? "page" : undefined}
                  onClick={() => setPage(n)}
                  className={
                    n === current
                      ? "size-9 rounded-lg bg-blue-600 text-white"
                      : button
                  }
                >
                  {n}
                </button>
              ))}
            <button
              className={button}
              aria-label="Next page"
              disabled={current === pages}
              onClick={() => setPage(current + 1)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </footer>
      </div>
      {editing && (
        <ProductModal
          categories={categories}
          {...editing}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}
      {notice && (
        <div
          role="status"
          className="fixed bottom-6 right-6 rounded-xl bg-slate-900 px-5 py-3 text-white"
        >
          {notice}
        </div>
      )}
    </section>
  );
}

function ProductModal({ mode, categories, item = {}, onClose, onSave }) {
  const dialog = useRef(null);
  const picker = useRef(null);
  const [image, setImage] = useState(item.image);
  const [imageFile, setImageFile] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const creating = item.id == null;
  const stock = mode !== "product";
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    node.querySelector("input").focus();
    return () => node.close();
  }, []);
  useEffect(() => () => {
    if (image?.startsWith("blob:")) URL.revokeObjectURL(image);
  }, [image]);
  async function upload(file) {
    if (!file || busy) return;
    setError("");
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      setError("Choose a PNG, JPG or WEBP image up to 5 MB.");
      return;
    }
    setBusy(true);
    try {
      setImage(URL.createObjectURL(file));
      setImageFile(file);
      setRemoveImage(false);
    } catch {
      setError("Could not read the image. Try another file.");
    } finally {
      setBusy(false);
    }
  }

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    let next;
    if (stock) {
      const qty = Number(data.qty);
      const value = item.stock + (mode === "in" ? qty : -qty);
      if (
        !Number.isSafeInteger(qty) ||
        qty < 1 ||
        !Number.isSafeInteger(value) ||
        value < 0
      )
        return setError("Check the available quantity.");
      next = { ...item, stock: value };
    } else {
      const category = categories.find((c) => String(c.id) === data.categoryId);
      const name = data.name.trim(),
        sku = data.sku.trim().toUpperCase();
      if (!category || !name || !sku)
        return setError("Enter a product name, SKU and category.");
      const price = Number(data.price),
        costPrice = Number(data.costPrice),
        quantity = Number(data.stock),
        lowStockThreshold = Number(data.lowStockThreshold);
      if (
        !Number.isFinite(price) || price < 0 || !Number.isFinite(costPrice) || costPrice < 0 ||
        ![quantity, lowStockThreshold].every(
          (n) => Number.isSafeInteger(n) && n >= 0,
        )
      )
        return setError("Check price and stock values.");
      next = {
        ...item,
        name,
        sku,
        categoryId: category.id,
        price,
        cost_price: costPrice,
        stock: quantity,
        lowStockThreshold,
        image: imageFile,
        remove_image: removeImage,
      };
    }
    setBusy(true);
    try {
      const message = await onSave(next);
      if (message) setError(message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      aria-labelledby="product-title"
      className="m-auto max-h-[92dvh] w-[calc(100%_-_2rem)] max-w-xl rounded-2xl bg-white text-slate-900 shadow-2xl backdrop:bg-slate-950/35 backdrop:backdrop-blur-sm dark:bg-slate-800 dark:text-white"
    >
      <form onSubmit={submit} className="space-y-4 p-5 text-sm sm:p-6">
        <div className="flex items-center gap-3 border-b border-slate-200 pb-4 dark:border-slate-700">
          <span className="grid size-10 place-items-center rounded-xl bg-blue-100 text-blue-600">
            {creating ? <Plus /> : <Pencil size={20} />}
          </span>
          <h2 id="product-title" className="flex-1 text-xl font-bold">
            {stock
              ? mode === "in"
                ? "Stock In"
                : "Stock Out"
              : creating
                ? "New Product"
                : "Edit Product"}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={21} />
          </button>
        </div>
        {stock ? (
          <>
            <p>
              {item.name} · Available stock: {item.stock}
            </p>
            <label>
              Quantity
              <input
                className={field}
                name="qty"
                required
                type="number"
                min="1"
                max={mode === "out" ? item.stock : undefined}
                defaultValue="1"
              />
            </label>
          </>
        ) : (
          <>
            <label className="block font-semibold">
              Product Name *
              <input
                className={field}
                name="name"
                required
                maxLength={90}
                defaultValue={item.name}
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="font-semibold">
                SKU *
                <input
                  className={field}
                  name="sku"
                  required
                  maxLength={32}
                  defaultValue={item.sku}
                />
              </label>
              <label className="font-semibold">
                Category *
                <select
                  required
                  className={field}
                  name="categoryId"
                  defaultValue={item.categoryId ?? ""}
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  {categories
                    .filter((c) => c.active || c.id === item.categoryId)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                        {!c.active ? " (inactive)" : ""}
                      </option>
                    ))}
                </select>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["costPrice", "Cost Price ($)"],
                ["price", "Price ($)"],
                ["stock", "Stock"],
                ["lowStockThreshold", "Low alert"],
              ].map(([key, label]) => (
                <label key={key} className="font-semibold">
                  {label}
                  <input
                    name={key}
                    required
                    type="number"
                    min="0"
                    step={key === "price" || key === "costPrice" ? "0.01" : 1}
                    className={field}
                    defaultValue={
                      item[key] ?? (key === "costPrice" ? item.cost_price : key === "lowStockThreshold" ? 5 : "")
                    }
                  />
                </label>
              ))}
            </div>
            <div>
              <p className="mb-2 font-semibold">Product Image (optional)</p>
              <input
                type="file"
                hidden
                ref={picker}
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => {
                  upload(e.target.files[0]);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                disabled={busy}
                onClick={() => picker.current.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  upload(e.dataTransfer.files[0]);
                }}
                className="flex w-full flex-col items-center gap-1.5 rounded-xl border border-dashed border-blue-400 bg-blue-50/40 p-4 hover:bg-blue-50 dark:bg-blue-950/40"
              >
                {image ? (
                  <img
                    src={image}
                    alt="Product preview"
                    className="h-16 max-w-full object-contain"
                  />
                ) : (
                  <CloudUpload className="text-slate-500" size={28} />
                )}
                <span>
                  <strong className="text-blue-600 dark:text-blue-400">
                    {busy ? "Processing..." : "Browse files"}
                  </strong>{" "}
                  or drag and drop
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  PNG, JPG, WEBP · Up to 5 MB
                </span>
              </button>
              {image && (
                <button
                  type="button"
                  disabled={busy}
                  className="mt-2 text-red-500"
                  onClick={() => {
                    setImage("");
                    setImageFile(null);
                    setRemoveImage(Boolean(item.image));
                  }}
                >
                  Remove image
                </button>
              )}
            </div>
          </>
        )}{" "}
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-700">
          <button
            type="button"
            className={button + " px-4 font-semibold"}
            onClick={onClose}
          >
            Cancel
          </button>
          <button type="submit" className={primary} disabled={busy}>
            <Check size={17} />
            {stock ? "Confirm" : creating ? "Save Product" : "Save Changes"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
