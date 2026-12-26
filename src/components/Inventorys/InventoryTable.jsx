import ProductIcon from "./ProductIcon";
import { CategoryBadge, StatusBadge } from "./Badges";
import { getStatus, money } from "../hooks/useInventory";

function Actions({ product, onEdit, onDelete }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <button onClick={() => onEdit(product)} className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-800 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand/30">
        Edit
      </button>
      <button onClick={() => onDelete(product)} className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-red-700 transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-300">
        Delete
      </button>
    </div>
  );
}

function Product({ product }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <ProductIcon icon={product.icon} image={product.image} />
      <div className="min-w-0">
        <p className="text-sm font-semibold leading-snug">{product.name}</p>
        <p className="font-mono text-[11px] text-slate-500">
          {product.sku} · Reorder at {product.reorderAt}
        </p>
      </div>
    </div>
  );
}

const qtyClass = (status) => (status === "out" ? "text-red-600" : "text-slate-900");

export default function InventoryTable({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return <p className="px-4 py-12 text-center text-sm text-slate-500">No products match your filters.</p>;
  }

  return (
    <>
      {/* Mobile: stacked cards */}
      <ul className="divide-y divide-slate-100 md:hidden">
        {products.map((p) => {
          const status = getStatus(p);
          return (
            <li key={p.id} className="space-y-3 p-4">
              <Product product={p} />
              <div className="flex flex-wrap items-center gap-2">
                <CategoryBadge category={p.category} />
                <StatusBadge status={status} />
              </div>
              <dl className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <dt className="text-slate-500">Stock Qty</dt>
                  <dd className={`font-mono text-sm font-medium ${qtyClass(status)}`}>{p.qty}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Unit Price</dt>
                  <dd className="font-mono text-sm">{money(p.price)}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Updated</dt>
                  <dd className="font-mono text-sm">{p.updated}</dd>
                </div>
              </dl>
              <Actions product={p} onEdit={onEdit} onDelete={onDelete} />
            </li>
          );
        })}
      </ul>

      {/* Tablet / desktop: table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[760px] text-left">
          <thead className="border-y border-slate-200 bg-slate-50 text-xs text-slate-600">
            <tr>
              <th className="px-5 py-3 font-medium">Product / SKU</th>
              <th className="px-3 py-3 font-medium">Category</th>
              <th className="px-3 py-3 font-medium">Stock Qty</th>
              <th className="px-3 py-3 font-medium">Unit Price</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3 font-medium">Last Updated</th>
              <th className="px-5 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => {
              const status = getStatus(p);
              return (
                <tr key={p.id} className="transition hover:bg-slate-50/70">
                  <td className="px-5 py-3"><Product product={p} /></td>
                  <td className="px-3 py-3"><CategoryBadge category={p.category} /></td>
                  <td className={`px-3 py-3 font-mono text-xs ${qtyClass(status)}`}>{p.qty}</td>
                  <td className="px-3 py-3 font-mono text-xs">{money(p.price)}</td>
                  <td className="px-3 py-3"><StatusBadge status={status} /></td>
                  <td className="px-3 py-3 font-mono text-xs text-slate-600">{p.updated}</td>
                  <td className="px-5 py-3"><Actions product={p} onEdit={onEdit} onDelete={onDelete} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
