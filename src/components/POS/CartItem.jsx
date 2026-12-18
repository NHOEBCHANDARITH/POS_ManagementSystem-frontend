import { Minus, Plus, Trash2 } from "lucide-react";
import ProductImage from "./ProductImage.jsx";

export default function CartItem({ item, onQuantity, onRemove }) {
  return (
    <article className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 border-b border-slate-100 py-4 last:border-0 sm:grid-cols-[64px_minmax(0,1fr)_auto_auto_auto]">
      <ProductImage type={item.image} alt={item.name} className="h-14 w-16 rounded-lg" />
      <div className="min-w-0">
        <strong className="block truncate text-sm text-slate-900">{item.name}</strong>
        <span className="mt-1 block text-[10px] text-slate-400">{item.sku}</span>
        {item.selected && (
          <span className="mt-1 block truncate text-[10px] text-blue-600">
            {Object.values(item.selected)
              .map((option) => option.label)
              .join(" · ")}
          </span>
        )}
      </div>
      <span className="hidden text-sm font-semibold text-slate-600 sm:block">
        ${item.price.toFixed(2)}
      </span>
      <div className="flex h-9 items-center rounded-lg border border-slate-200">
        <button
          className="grid h-full w-8 place-items-center text-slate-500 hover:text-blue-600"
          onClick={() => onQuantity(item.cartKey, -1)}
        >
          <Minus size={13} />
        </button>
        <span className="w-7 text-center text-xs font-bold">{item.qty}</span>
        <button
          className="grid h-full w-8 place-items-center text-slate-500 hover:text-blue-600"
          onClick={() => onQuantity(item.cartKey, 1)}
        >
          <Plus size={13} />
        </button>
      </div>
      <strong className="hidden w-24 text-right text-sm text-slate-900 sm:block">
        ${(item.price * item.qty).toFixed(2)}
      </strong>
      <button
        className="absolute right-5 mt-12 text-slate-300 hover:text-rose-600 sm:static sm:mt-0"
        onClick={() => onRemove(item.cartKey)}
      >
        <Trash2 size={17} />
      </button>
    </article>
  );
}
