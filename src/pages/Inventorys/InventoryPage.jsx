import { useMemo, useState } from "react";
import StatCard from "../../components/Inventorys/StatCard";
import LowStockAlert from "../../components/Inventorys/LowStockAlert";
import StockForm from "../../components/Inventorys/StockForm";
import InventoryTable from "../components/InventoryTable";
import { DeleteProductModal, EditProductModal } from "../components/ProductModals";
import { getStatus, useInventory } from "../hooks/useInventory";
import { CATALOG_INFO, CATEGORIES, STATUS_TABS, SYNC_INFO } from "../data/inventory";

/**
 * Drop this page into your dashboard layout / router, e.g.
 *   <Route path="/inventory" element={<InventoryPage />} />
 */
export default function InventoryPage() {
  const { products, applyMovement, updateProduct, removeProduct, stats } = useInventory();
  const [filter, setFilter] = useState("all"); // all | in | low | out | lowout
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const s = getStatus(p);
      const statusOk = filter === "all" || (filter === "lowout" ? s !== "in" : s === filter);
      const catOk = category === "all" || p.category === category;
      const textOk = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
      return statusOk && catOk && textOk;
    });
  }, [products, filter, category, query]);

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <StatCard label="Tracked SKUs" value={stats.skus} hint={CATALOG_INFO} />
          <StatCard label="Total Units on Hand" value={stats.units} hint={SYNC_INFO} />
          <StatCard
            label="Low Stock Alerts"
            value={stats.lowCount}
            valueClassName={stats.lowCount ? "text-amber-700" : ""}
            hint="At or below reorder threshold"
            hintClassName="text-amber-700"
          />
        </div>

        <LowStockAlert
          items={stats.attention}
          active={filter === "lowout"}
          onFilter={() => setFilter("lowout")}
          onClear={() => setFilter("all")}
        />

        <StockForm products={products} onSubmit={applyMovement} />

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="-mx-1 overflow-x-auto px-1">
              <div role="tablist" className="inline-flex gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
                {STATUS_TABS.map((t) => (
                  <button
                    key={t.key}
                    role="tab"
                    aria-selected={filter === t.key}
                    onClick={() => setFilter(t.key)}
                    className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition ${
                      filter === t.key ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {t.label} ({stats.counts[t.key]})
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by category"
                className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SKU or product..."
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20 sm:w-60"
              />
            </div>
          </div>

          <InventoryTable products={visible} onEdit={setEditing} onDelete={setDeleting} />
        </section>
      </main>

      {editing && <EditProductModal product={editing} onClose={() => setEditing(null)} onSave={updateProduct} />}
      {deleting && <DeleteProductModal product={deleting} onClose={() => setDeleting(null)} onConfirm={removeProduct} />}
    </div>
  );
}
