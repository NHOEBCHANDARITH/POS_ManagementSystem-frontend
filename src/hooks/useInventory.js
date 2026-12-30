import { useCallback, useEffect, useMemo, useState } from "react";
import { listCategories } from "../services/categoryService";
import { deleteProduct, updateProduct, apiErrorMessage } from "../services/productService";
import { adjustInventory, listInventory } from "../services/inventoryService";
import { getCurrentUser } from "../services/authService";
import { getCachedRequest, requestKey } from "../services/requestDeduper";

export const getStatus = (product) =>
  product.stock <= 0 ? "out" : product.stock <= product.lowStockThreshold ? "low" : "in";
export const money = (value) =>
  Number(value).toLocaleString("en-US", { style: "currency", currency: "USD" });
export const nextStock = (stock, type, qty) =>
  type === "in" ? stock + qty : type === "out" ? stock - qty : qty;

export function useInventory() {
  const [data, setData] = useState(() => {
    const products = getCachedRequest(requestKey("inventory", { per_page: 100 }), { allowStale: true });
    const categories = getCachedRequest(requestKey("categories", { per_page: 100 }), { allowStale: true });
    const loaded = Array.isArray(products) && Array.isArray(categories);
    return {
      products: loaded ? products : [],
      categories: loaded ? categories : [],
      loading: !loaded,
      loaded,
      error: null,
    };
  });
  const [notice, setNotice] = useState(null);
  const role = String(getCurrentUser()?.role || "").toLowerCase();
  const authorized = role === "admin" || role === "manager";
  const reload = useCallback(async (isActive = () => true) => {
    if (!authorized) {
      setData({ products: [], categories: [], loading: false, loaded: true, error: null });
      return;
    }
    setData((previous) => previous.error ? { ...previous, error: null } : previous);
    try {
      const [products, categories] = await Promise.all([listInventory(), listCategories()]);
      if (isActive()) setData({ products, categories, loading: false, loaded: true, error: null });
    } catch (error) {
      if (isActive()) setData((previous) => ({ ...previous, loading: false, error }));
    }
  }, [authorized]);
  useEffect(() => {
    let active = true;
    reload(() => active);
    return () => { active = false; };
  }, [reload]);

  const counts = useMemo(() => {
    const result = { all: data.products.length, in: 0, low: 0, out: 0, units: 0 };
    for (const product of data.products) {
      result[getStatus(product)] += 1;
      result.units += product.stock;
    }
    result.lowout = result.low + result.out;
    return result;
  }, [data.products]);

  async function commit(product, mode, values = {}) {
    try {
      if (mode === "delete") {
        await deleteProduct(product.id);
      } else if (mode === "edit") {
        const stockDelta = Number(values.stock) - Number(product.stock);
        const productFields = { ...values };
        delete productFields.stock;
        delete productFields.stock_qty;
        await updateProduct(product.id, productFields);
        if (stockDelta) await adjustInventory({ product_id: product.id, quantity: stockDelta, reason: "Inventory product edit", notes: "Stock quantity changed" });
      } else {
        const quantity = mode === "adjust"
          ? Number(values.qty) - product.stock
          : (mode === "in" ? Number(values.qty) : -Number(values.qty));
        if (!Number.isSafeInteger(quantity) || quantity === 0) return "Enter a non-zero whole quantity.";
        await adjustInventory({
          product_id: product.id,
          quantity,
          reason: mode === "adjust" ? "Stock count adjustment" : mode === "in" ? "Stock received" : "Stock removed",
          notes: values.note || "",
        });
      }
      await reload();
      const text = mode === "delete" ? "Product deleted" : mode === "edit" ? "Product updated" : "Inventory adjusted";
      setNotice({ logged: true, text });
      return "";
    } catch (error) {
      return apiErrorMessage(error, "Could not save changes.");
    }
  }

  return { ...data, authorized, counts, commit, notice, setNotice, reload };
}
