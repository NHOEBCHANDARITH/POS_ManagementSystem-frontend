import { Search, ShoppingCart } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../../components/POS/ProductCard.jsx";
import { categories, products } from "../../data/sampleData.js";

export default function POSCheckout({ cart, addToCart }) {
  const [category, setCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const filtered = useMemo(() => products.filter((product) => {
    return (
      (category === "All Products" || product.category === category) &&
      (product.name.toLowerCase().includes(query) || product.sku.toLowerCase().includes(query))
    );
  }), [category, query]);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Product catalog</h2>
          <p className="mt-1 text-xs text-slate-500">
            Search products, review configurations, and add items to the current sale.
          </p>
        </div>
        <Link
          to="/cart"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-950 px-4 text-xs font-bold text-white hover:bg-slate-800"
        >
          <ShoppingCart size={16} /> Review cart ({count})
        </Link>
      </div>
      <label className="mb-4 flex h-12 max-w-3xl items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 shadow-sm focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50">
        <Search size={19} className="text-slate-400" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full border-0 bg-transparent text-sm outline-none"
          placeholder="Search by product name, SKU, or barcode..."
        />
      </label>
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`shrink-0 rounded-lg border px-4 py-2 text-xs font-bold transition ${category === item ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-blue-300"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mb-3 flex justify-between text-xs text-slate-500">
        <span>{category}</span>
        <span>{filtered.length} products</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addToCart} />
        ))}
      </div>
    </section>
  );
}
