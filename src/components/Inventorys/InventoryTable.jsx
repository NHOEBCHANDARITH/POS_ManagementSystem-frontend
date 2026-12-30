import { memo, useMemo } from "react";
import { Pencil, Trash2, ArrowLeftRight } from "lucide-react";
import { getStatus, money } from "../../hooks/useInventory";
import { button } from "../../data/catalog";
import { muted, dateTime } from "../../data/inventory";
import ProductIcon from "./ProductIcon";
import { StatusBadge, CategoryBadge } from "./Badges";
function InventoryTable({ products, categories, open }) {
  const names = useMemo(() => new Map(categories.map((category) => [String(category.id), category.name])), [categories]);
  if (!products.length)
    return <p className={"p-10 text-center " + muted}>No matching products.</p>;
  return (
    <div className="overflow-x-auto px-4">
      <table className="w-full text-left text-sm">
        <thead className="hidden bg-slate-50 text-slate-600 lg:table-header-group dark:bg-slate-900 dark:text-slate-300">
          <tr>
            {[
              "Product / SKU",
              "Category",
              "Stock",
              "Unit price",
              "Status",
              "Last updated",
              "Actions",
            ].map((h) => (
              <th key={h} className="px-3 py-3 font-semibold last:text-right">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block divide-y divide-slate-100 lg:table-row-group dark:divide-slate-700">
          {products.map((p) => (
            <tr
              key={p.id}
              className="flex flex-wrap items-center gap-3 py-4 hover:bg-blue-50/50 lg:table-row dark:hover:bg-slate-700/50 [&>td]:lg:px-3 [&>td]:lg:py-3"
            >
              <td className="w-full lg:w-auto">
                <div className="flex items-center gap-3">
                  <ProductIcon product={p} />
                  <div className="min-w-0 [overflow-wrap:anywhere]">
                    <strong className="font-semibold">{p.name}</strong>
                    <p className={"text-xs " + muted}>{p.sku}</p>
                  </div>
                </div>
              </td>
              <td>
                <CategoryBadge
                  category={names.get(String(p.categoryId)) || "Unassigned"}
                />
              </td>
              <td>
                <strong>{p.stock}</strong>
                <span className={"ml-1 text-xs lg:ml-0 lg:block " + muted}>
                  Min {p.lowStockThreshold}
                </span>
              </td>
              <td>{money(p.price)}</td>
              <td>
                <StatusBadge status={getStatus(p)} />
              </td>
              <td className={"text-xs " + muted}>{dateTime(p.updated)}</td>
              <td className="ml-auto">
                <div className="flex justify-end gap-2">
                  {[
                    [
                      "stock",
                      "Update",
                      ArrowLeftRight,
                      "text-blue-600 dark:text-blue-400",
                    ],
                    ["edit", "Edit", Pencil, ""],
                    ["delete", "Delete", Trash2, "text-rose-600"],
                  ].map(([mode, label, Icon, color]) => (
                    <button
                      key={mode}
                      title={label}
                      aria-label={label + " " + p.name}
                      className={button + " " + color}
                      onClick={() => open({ mode, product: p })}
                    >
                      <Icon size={16} />
                    </button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default memo(InventoryTable);
