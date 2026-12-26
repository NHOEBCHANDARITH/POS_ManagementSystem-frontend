import { useMemo, useState } from "react";
import { initialProducts } from "../data/inventory";

export const getStatus = (p) => (p.qty <= 0 ? "out" : p.qty <= p.reorderAt ? "low" : "in");

export const money = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const today = () => new Date().toISOString().slice(0, 10);

/**
 * Holds the product list, stock movements and derived stats.
 * To connect a real backend: replace the useState initializer with a fetch
 * (useEffect + setProducts) and make applyMovement / updateProduct / removeProduct call your API.
 */
export function useInventory() {
  const [products, setProducts] = useState(initialProducts);

  // Returns { ok, message } so the form can show feedback.
  const applyMovement = ({ productId, type, qty, image }) => {
    const product = products.find((p) => p.id === Number(productId));
    if (!product) return { ok: false, message: "Choose a product first." };
    if (!Number.isInteger(qty) || qty < 0) return { ok: false, message: "Enter a whole number of 0 or more." };
    if (type !== "adjust" && qty === 0) return { ok: false, message: "Quantity must be at least 1." };
    if (type === "out" && qty > product.qty)
      return { ok: false, message: `Only ${product.qty} on hand for ${product.name}.` };

    const nextQty = type === "in" ? product.qty + qty : type === "out" ? product.qty - qty : qty;
    setProducts((prev) =>
      prev.map((p) =>
        p.id === product.id ? { ...p, qty: nextQty, image: image ?? p.image, updated: today() } : p
      )
    );
    return { ok: true, message: `${product.name}: ${product.qty} → ${nextQty} units.` };
  };

  const updateProduct = (id, changes) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...changes, updated: today() } : p)));

  const removeProduct = (id) => setProducts((prev) => prev.filter((p) => p.id !== id));

  const stats = useMemo(() => {
    const withStatus = products.map((p) => ({ ...p, status: getStatus(p) }));
    const attention = withStatus.filter((p) => p.status !== "in");
    return {
      skus: products.length,
      units: products.reduce((sum, p) => sum + p.qty, 0),
      lowCount: attention.length,
      counts: {
        all: products.length,
        in: withStatus.filter((p) => p.status === "in").length,
        low: withStatus.filter((p) => p.status === "low").length,
        out: withStatus.filter((p) => p.status === "out").length,
      },
      attention,
    };
  }, [products]);

  return { products, applyMovement, updateProduct, removeProduct, stats };
}
