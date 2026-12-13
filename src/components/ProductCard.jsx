import { Eye, Plus, PackageCheck } from "lucide-react";
import { Link } from "react-router-dom";
import ProductImage from "./ProductImage.jsx";

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative h-40">
        <ProductImage type={product.image} alt={product.name} className="h-full w-full" />
        <span className={`absolute left-3 top-3 flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold backdrop-blur ${product.stock < 10 ? "bg-amber-50/95 text-amber-700" : "bg-emerald-50/95 text-emerald-700"}`}>
          <PackageCheck size={12} />
          {product.stock < 10 ? `Only ${product.stock} left` : `${product.stock} in stock`}
        </span>
      </div>
      <div className="p-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">{product.category}</p>
        <h3 className="mt-1.5 truncate text-sm font-bold text-slate-900">{product.name}</h3>
        <p className="mt-1 text-[11px] text-slate-400">{product.sku}</p>
        <strong className="mt-3 block text-lg font-extrabold text-slate-950">${product.price.toFixed(2)}</strong>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-2 text-[11px] font-bold text-white transition hover:bg-blue-700" onClick={() => onAdd(product)}>
            <Plus size={15} /> Add to cart
          </button>
          <Link className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2 text-[11px] font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-600" to={`/products/${product.id}`}>
            <Eye size={15} /> View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
