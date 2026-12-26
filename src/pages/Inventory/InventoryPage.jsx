import { useState } from "react";
import {
  History,
  ArrowLeftRight,
  Boxes,
  Package,
  TriangleAlert,
  PackageX,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";
import { panel, primary, button, field, pageSize } from "../../data/catalog";
import { loadActivity } from "../../data/inventoryActivity";
import { STATUS, muted, dateTime } from "../../data/inventory";
import { getStatus, useInventory } from "../../hooks/useInventory";
import StatCard from "../../components/Inventorys/StatCard";
import LowStockAlert from "../../components/Inventorys/LowStockAlert";
import InventoryTable from "../../components/Inventorys/InventoryTable";
import StockForm from "../../components/Inventorys/StockForm";
import Modal from "../../components/Inventorys/Modal";
import {
  EditProductModal,
  DeleteProductModal,
} from "../../components/Inventorys/ProductModals";

function HistoryModal({ onClose }) {
  const logs = loadActivity()?.filter((r) => r.module === "Inventory");
  return (
    <Modal title="Inventory history" onClose={onClose}>
      {!logs?.length ? (
        <p>
          {logs
            ? "No inventory changes recorded yet."
            : "Unable to load history."}
        </p>
      ) : (
        <ol className="divide-y divide-slate-200 dark:divide-slate-700">
          {logs.map((r) => (
            <li key={r.id} className="space-y-1 py-3 text-sm">
              <b>{r.action}</b>
              <p className="break-words">{r.details}</p>
              <small className={muted}>
                {r.user} · {dateTime(r.timestamp)} ICT
              </small>
            </li>
          ))}
        </ol>
      )}
    </Modal>
  );
}
export default function InventoryPage({ currentUser }) {
  const { products, categories, error, counts, commit, notice, setNotice } =
    useInventory(currentUser);
  const [modal, open] = useState(null);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const visible = products.filter((p) => {
    const state = getStatus(p);
    return (
      (filter === "all" ||
        filter === state ||
        (filter === "lowout" && state !== "in")) &&
      (!category || String(p.categoryId) === category) &&
      [p.name, p.sku].some((s) => s.toLowerCase().includes(term))
    );
  });
  const pages = Math.max(1, Math.ceil(visible.length / pageSize));
  const current = Math.min(page, pages),
    start = (current - 1) * pageSize;
  const onClose = () => open(null);
  const props = { onClose, commit, product: modal?.product };
  function show(status) {
    setFilter(status);
    setCategory("");
    setQuery("");
    setPage(1);
  }
  if (error)
    return (
      <p role="alert">
        Unable to read your product catalog. Check browser storage.
      </p>
    );
  return (
    <section className="min-w-0 space-y-5 text-slate-900 dark:text-slate-100 [&_button:enabled]:cursor-pointer">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Inventory
          </h1>
          <p className={"mt-1 text-sm " + muted}>
            Track stock levels and record inventory changes.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className={
              button +
              " gap-2 bg-white px-4 text-sm font-semibold dark:bg-slate-800"
            }
            onClick={() => open({ mode: "history" })}
          >
            <History size={17} />
            History
          </button>
          <button
            disabled={!products.length}
            className={primary}
            onClick={() => open({ mode: "stock", product: products[0] })}
          >
            <ArrowLeftRight size={17} />
            Update stock
          </button>
        </div>
      </header>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ["Tracked SKUs", counts.all, Boxes, "bg-blue-100 text-blue-700"],
          [
            "Units on hand",
            counts.units,
            Package,
            "bg-emerald-100 text-emerald-700",
          ],
          [
            "Low stock",
            counts.low,
            TriangleAlert,
            "bg-amber-100 text-amber-800",
          ],
          ["Out of stock", counts.out, PackageX, "bg-rose-100 text-rose-700"],
        ].map(([label, value, icon, color]) => (
          <StatCard key={label} {...{ label, value, icon, color }} />
        ))}
      </div>
      {notice && (
        <div
          role="status"
          className={
            "flex items-center justify-between gap-3 rounded-lg p-3 text-sm " +
            (notice.logged
              ? "bg-emerald-50 text-emerald-800"
              : "bg-amber-100 text-amber-900")
          }
        >
          <span className="min-w-0 break-words">{notice.text}</span>
          <button aria-label="Dismiss" onClick={() => setNotice(null)}>
            <X size={17} />
          </button>
        </div>
      )}
      <LowStockAlert
        counts={counts}
        active={filter === "lowout"}
        onClick={() => show(filter === "lowout" ? "all" : "lowout")}
      />
      <div className={panel + " overflow-hidden"}>
        <div className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
          <h2 className="mr-auto w-full text-lg font-bold lg:w-auto">
            Stock levels
          </h2>
          <div className="relative min-w-0 flex-[1_1_220px] lg:max-w-xs">
            <Search
              size={17}
              className="absolute top-3.5 left-3 text-slate-400"
            />
            <input
              type="search"
              aria-label="Search inventory"
              placeholder="Search product or SKU..."
              className={field + " pl-10"}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <select
            className={field + " max-w-full sm:w-auto!"}
            aria-label="Filter by category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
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
            className={field + " sm:w-auto!"}
            aria-label="Filter by status"
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setPage(1);
            }}
          >
            {Object.entries({
              all: { label: "All statuses" },
              ...STATUS,
              lowout: { label: "Needs reorder" },
            }).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label} ({counts[k]})
              </option>
            ))}
          </select>
        </div>
        <InventoryTable
          products={visible.slice(start, start + pageSize)}
          categories={categories}
          open={open}
        />
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 p-4 text-sm dark:border-slate-700">
          <span>
            Showing {visible.length ? start + 1 : 0}–
            {Math.min(start + pageSize, visible.length)} of {visible.length}
          </span>
          <div className="flex items-center gap-3">
            <button
              aria-label="Previous page"
              className={button}
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeft size={16} />
            </button>
            {current} / {pages}
            <button
              aria-label="Next page"
              className={button}
              disabled={current === pages}
              onClick={() => setPage(current + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </footer>
      </div>
      {modal?.mode === "stock" && <StockForm {...props} products={products} />}
      {modal?.mode === "edit" && (
        <EditProductModal {...props} categories={categories} />
      )}
      {modal?.mode === "delete" && <DeleteProductModal {...props} />}
      {modal?.mode === "history" && <HistoryModal onClose={onClose} />}
    </section>
  );
}
