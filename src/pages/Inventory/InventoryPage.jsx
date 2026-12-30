import { useEffect, useMemo, useState } from "react";
import {
  History, ArrowLeftRight, Boxes, Package, TriangleAlert, PackageX,
  ChevronLeft, ChevronRight, Search, X,
} from "lucide-react";
import { panel, primary, button, field, pageSize } from "../../data/catalog";
import { STATUS, muted, dateTime } from "../../data/inventory";
import { getStatus, useInventory } from "../../hooks/useInventory";
import { listMovementPage } from "../../services/inventoryService";
import { apiErrorMessage } from "../../services/productService";
import { getCachedRequest, requestKey } from "../../services/requestDeduper";
import CatalogSkeleton from "../../components/common/CatalogSkeleton";
import StatCard from "../../components/Inventorys/StatCard";
import LowStockAlert from "../../components/Inventorys/LowStockAlert";
import InventoryTable from "../../components/Inventorys/InventoryTable";
import StockForm from "../../components/Inventorys/StockForm";
import Modal from "../../components/Inventorys/Modal";
import { EditProductModal, DeleteProductModal } from "../../components/Inventorys/ProductModals";

function HistoryModal({ onClose }) {
  const movementCacheKey = requestKey("inventory-movements-page", { per_page: 15, page: 1 });
  const cachedLogs = getCachedRequest(movementCacheKey, { allowStale: true });
  const [result, setResult] = useState(() => cachedLogs);
  const [page, setPage] = useState(() => cachedLogs?.currentPage ?? 1);
  const [loading, setLoading] = useState(() => cachedLogs === undefined);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    listMovementPage({ page, per_page: 15 })
      .then((next) => { if (active) setResult(next); })
      .catch((err) => { if (active) setError(apiErrorMessage(err, "Unable to load inventory history.")); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [page]);

  function goToPage(nextPage) {
    setError("");
    setLoading(true);
    setPage(nextPage);
  }

  const logs = result?.rows ?? [];
  return (
    <Modal title="Inventory history" onClose={onClose}>
      {loading && !logs.length && <p role="status">Loading history…</p>}
      {error && <p role="alert">{error}{logs.length ? " Showing the previous page." : ""}</p>}
      {!loading && !error && !logs.length && <p>No inventory changes recorded yet.</p>}
      {logs.length > 0 && (
        <ol className="max-h-[60vh] divide-y divide-slate-200 overflow-y-auto dark:divide-slate-700">
          {logs.map((row) => (
            <li key={row.id} className="space-y-1 py-3 text-sm">
              <b>{row.reason || row.movement_type || "Stock movement"}</b>
              <p className="break-words">
                {row.product?.name} ({row.product?.sku}) · {row.quantity > 0 ? "+" : ""}{row.quantity} units{(row.note || row.notes) ? ` · ${row.note || row.notes}` : ""}
              </p>
              <small className={muted}>{row.user?.full_name || "Staff"} · {dateTime(row.created_at)} ICT</small>
            </li>
          ))}
        </ol>
      )}
      {result && result.lastPage > 1 && (
        <footer className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 text-sm dark:border-slate-700">
          <span>{loading ? "Loading… " : ""}{result.total} movements</span>
          <div className="flex items-center gap-3">
            <button type="button" className={button} disabled={loading || result.currentPage <= 1} onClick={() => goToPage(result.currentPage - 1)}>Previous</button>
            <span>{result.currentPage} / {result.lastPage}</span>
            <button type="button" className={button} disabled={loading || result.currentPage >= result.lastPage} onClick={() => goToPage(result.currentPage + 1)}>Next</button>
          </div>
        </footer>
      )}
    </Modal>
  );
}

export default function InventoryPage() {
  const { products, categories, error, loading, loaded, authorized, counts, commit, notice, setNotice } = useInventory();
  const [modal, open] = useState(null);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const visible = useMemo(() => products.filter((product) => {
    const state = getStatus(product);
    return (filter === "all" || filter === state || (filter === "lowout" && state !== "in")) &&
      (!category || String(product.categoryId) === category) &&
      [product.name, product.sku].some((value) => value.toLowerCase().includes(term));
  }), [products, filter, category, term]);
  const pages = Math.max(1, Math.ceil(visible.length / pageSize));
  const current = Math.min(page, pages);
  const start = (current - 1) * pageSize;
  const visibleRows = useMemo(() => visible.slice(start, start + pageSize), [visible, start]);
  const onClose = () => open(null);
  const props = { onClose, commit, product: modal?.product };
  function show(status) { setFilter(status); setCategory(""); setQuery(""); setPage(1); }

  if (!authorized) return <p role="alert">Inventory is available to administrators and managers.</p>;
  if (loading) return <CatalogSkeleton label="Loading inventory" />;
  if (error && !loaded) return <p role="alert">Unable to load inventory: {apiErrorMessage(error)}</p>;

  return (
    <section className="min-w-0 space-y-5 text-slate-900 dark:text-slate-100 [&_button:enabled]:cursor-pointer">
      {error && <p role="alert" className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">Could not refresh inventory. Showing the last loaded results. {apiErrorMessage(error)}</p>}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Inventory</h1>
          <p className={"mt-1 text-sm " + muted}>Track stock levels and record inventory changes.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={button + " gap-2 bg-white px-4 text-sm font-semibold dark:bg-slate-800"} onClick={() => open({ mode: "history" })}>
            <History size={17} />History
          </button>
          <button disabled={!products.length} className={primary} onClick={() => open({ mode: "stock", product: products[0] })}>
            <ArrowLeftRight size={17} />Update stock
          </button>
        </div>
      </header>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ["Tracked SKUs", counts.all, Boxes, "bg-blue-100 text-blue-700"],
          ["Units on hand", counts.units, Package, "bg-emerald-100 text-emerald-700"],
          ["Low stock", counts.low, TriangleAlert, "bg-amber-100 text-amber-800"],
          ["Out of stock", counts.out, PackageX, "bg-rose-100 text-rose-700"],
        ].map(([label, value, icon, color]) => <StatCard key={label} {...{ label, value, icon, color }} />)}
      </div>
      {notice && <div role="status" className={"flex items-center justify-between gap-3 rounded-lg p-3 text-sm " + (notice.logged ? "bg-emerald-50 text-emerald-800" : "bg-amber-100 text-amber-900")}>
        <span className="min-w-0 break-words">{notice.text}</span>
        <button aria-label="Dismiss" onClick={() => setNotice(null)}><X size={17} /></button>
      </div>}
      <LowStockAlert counts={counts} active={filter === "lowout"} onClick={() => show(filter === "lowout" ? "all" : "lowout")} />
      <div className={panel + " overflow-hidden"}>
        <div className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
          <h2 className="mr-auto w-full text-lg font-bold lg:w-auto">Stock levels</h2>
          <div className="relative min-w-0 flex-[1_1_220px] lg:max-w-xs">
            <Search size={17} className="absolute top-3.5 left-3 text-slate-400" />
            <input type="search" aria-label="Search inventory" placeholder="Search product or SKU..." className={field + " pl-10"} value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
          </div>
          <select className={field + " max-w-full sm:w-auto!"} aria-label="Filter by category" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
            <option value="">All categories</option>{categories.map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}
          </select>
          <select className={field + " sm:w-auto!"} aria-label="Filter by status" value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }}>
            {Object.entries({ all: { label: "All statuses" }, ...STATUS, lowout: { label: "Needs reorder" } }).map(([key, value]) => <option key={key} value={key}>{value.label} ({counts[key]})</option>)}
          </select>
        </div>
        <InventoryTable products={visibleRows} categories={categories} open={open} />
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 p-4 text-sm dark:border-slate-700">
          <span>Showing {visible.length ? start + 1 : 0}–{Math.min(start + pageSize, visible.length)} of {visible.length}</span>
          <div className="flex items-center gap-3">
            <button aria-label="Previous page" className={button} disabled={current === 1} onClick={() => setPage(current - 1)}><ChevronLeft size={16} /></button>
            {current} / {pages}
            <button aria-label="Next page" className={button} disabled={current === pages} onClick={() => setPage(current + 1)}><ChevronRight size={16} /></button>
          </div>
        </footer>
      </div>
      {modal?.mode === "stock" && <StockForm {...props} products={products} />}
      {modal?.mode === "edit" && <EditProductModal {...props} categories={categories} />}
      {modal?.mode === "delete" && <DeleteProductModal {...props} />}
      {modal?.mode === "history" && <HistoryModal onClose={onClose} />}
    </section>
  );
}
