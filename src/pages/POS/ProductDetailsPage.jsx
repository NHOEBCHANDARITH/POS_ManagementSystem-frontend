import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingCart } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProductGallery from "../../components/POS/ProductGallery.jsx";
import ProductVariations from "../../components/POS/ProductVariations.jsx";
import { products } from "../../data/sampleData.js";

export default function ProductDetailsPage({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => item.id === Number(id));
  const initial = Object.fromEntries(
    Object.entries(product?.variations || {}).map(([name, options]) => [name, options[0]])
  );
  const [selected, setSelected] = useState(initial);
  const [quantity, setQuantity] = useState(1);
  const price = useMemo(
    () =>
      product
        ? product.price +
          Object.values(selected).reduce((sum, option) => sum + (option.price || 0), 0)
        : 0,
    [product, selected]
  );
  if (!product)
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
        <h2 className="font-bold">Product not found</h2>
        <Link className="mt-4 inline-block text-sm font-bold text-blue-600" to="/">
          Back to products
        </Link>
      </div>
    );
  const imageIndex = selected.Color?.image ?? 0;
  const sku = `${product.sku.split("-").slice(0, 2).join("-")}${
    Object.values(selected).length
      ? `-${Object.values(selected)
          .map((option) => option.value)
          .join("-")}`
      : ""
  }`;

  return (
    <section>
      <button
        onClick={() => navigate("/")}
        className="mb-5 inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft size={16} /> Back to products
      </button>
      <div className="grid gap-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-[minmax(340px,.85fr)_minmax(0,1.15fr)] lg:p-8">
        <ProductGallery product={product} preferredImage={imageIndex} />
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            {product.category}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            {product.name}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
            <span className="text-slate-400">SKU: {sku}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700">
              <CheckCircle2 size={13} /> {product.stock} in stock
            </span>
          </div>
          <p className="mt-5 text-3xl font-extrabold text-slate-950">${price.toFixed(2)}</p>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-600">{product.description}</p>
          {Object.keys(product.variations).length > 0 && (
            <div className="mt-7 border-t border-slate-100 pt-6">
              <ProductVariations
                variations={product.variations}
                selected={selected}
                onSelect={(name, option) =>
                  setSelected((current) => ({ ...current, [name]: option }))
                }
              />
            </div>
          )}
          <div className="mt-7 border-t border-slate-100 pt-6">
            <h3 className="text-sm font-bold text-slate-900">Key specifications</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2 text-xs text-slate-600">
                  <i className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <div className="flex h-12 items-center rounded-lg border border-slate-200">
              <button
                className="grid h-full w-10 place-items-center text-slate-500"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              >
                <Minus size={15} />
              </button>
              <span className="w-9 text-center text-sm font-bold">{quantity}</span>
              <button
                className="grid h-full w-10 place-items-center text-slate-500"
                onClick={() => setQuantity((value) => value + 1)}
              >
                <Plus size={15} />
              </button>
            </div>
            <button
              onClick={() => {
                addToCart(product, quantity, selected);
                navigate("/cart");
              }}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-bold text-white shadow-md shadow-blue-200 hover:bg-blue-700"
            >
              <ShoppingCart size={18} /> Add {quantity} to cart · ${(price * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
