import { memo } from "react";
import { Eye, Plus, PackageCheck } from "lucide-react";
import { Link } from "react-router-dom";
import ProductImage from "./ProductImage.jsx";

function ProductCard({ product, onAdd }) {
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock < 10;

  const stockStyle = isOutOfStock
    ? "bg-red-50 text-red-600"
    : isLowStock
      ? "bg-amber-50 text-amber-600"
      : "bg-emerald-50 text-emerald-600";

  const stockLabel = isOutOfStock
    ? "Out of stock"
    : isLowStock
      ? `Only ${product.stock} left`
      : `${product.stock} in stock`;

  return (
    <article
      className="
        group flex h-full min-w-0 flex-col overflow-hidden
        rounded-2xl border border-slate-200
        bg-white shadow-sm
        transition-all duration-300
        hover:border-blue-200 hover:shadow-lg
        dark:border-slate-700 dark:bg-slate-800
      "
    >
      {/* Product Image */}
      <div
        className="
          relative aspect-[4/3] overflow-hidden
          bg-slate-100 dark:bg-slate-700
        "
      >
        <ProductImage
          type={product.image}
          alt={product.name}
          className="
            h-full w-full object-cover
            transition-transform duration-300
            group-hover:scale-105
          "
        />

        {/* Stock Badge */}
        <span
          className={`
            absolute left-3 top-3
            inline-flex items-center gap-1.5
            rounded-lg px-2.5 py-1.5
            text-[10px] font-semibold shadow-sm
            ${stockStyle}
          `}
        >
          <PackageCheck size={13} />
          {stockLabel}
        </span>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {/* Category */}
        <p
          className="
            truncate text-[10px] font-semibold
            uppercase tracking-wider text-blue-600
            dark:text-blue-400
          "
        >
          {product.category}
        </p>

        {/* Product Name */}
        <h3
          title={product.name}
          className="
            mt-1 line-clamp-2 min-h-10
            text-sm font-semibold leading-5
            text-slate-900
            sm:text-base dark:text-white
          "
        >
          {product.name}
        </h3>

        {/* SKU */}
        <p className="mt-1 text-xs text-slate-500">SKU: {product.sku}</p>

        {/* Price */}
        <div className="mt-auto pt-4">
          <strong
            className="
              text-xl font-bold text-slate-950
              sm:text-2xl dark:text-white
            "
          >
            ${Number(product.price).toFixed(2)}
          </strong>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex items-center gap-2">
          {/* Add to Cart */}
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => onAdd(product)}
            className="
              inline-flex min-h-10 min-w-0 flex-1
              items-center justify-center gap-1.5
              rounded-xl bg-blue-600 px-2 py-2
              text-xs font-semibold text-white
              transition-all duration-200
              hover:bg-blue-700
              active:scale-[0.98]
              disabled:cursor-not-allowed
              disabled:bg-slate-300
              focus-visible:ring-2 focus-visible:ring-blue-500
              focus-visible:ring-offset-2
            "
          >
            <Plus size={16} className="shrink-0" />
            <span>{isOutOfStock ? "Sold out" : "Add to cart"}</span>
          </button>

          {/* View Details */}
          <Link
            to={`/products/${product.id}`}
            title="View product details"
            aria-label={`View details of ${product.name}`}
            className="
              inline-flex size-10 shrink-0
              items-center justify-center
              rounded-xl border border-slate-200
              text-slate-600
              transition-all duration-200
              hover:border-blue-500
              hover:bg-blue-50 hover:text-blue-600
              active:scale-95
              dark:border-slate-600
              dark:text-slate-300
            "
          >
            <Eye size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
