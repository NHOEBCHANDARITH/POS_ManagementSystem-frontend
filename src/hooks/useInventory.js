import { useState } from "react";
import { loadCatalog, useCatalog, persist, productKey } from "../data/catalog";
import { MOVEMENT_TYPES } from "../data/inventory";
import { logActivity } from "../data/inventoryActivity";

export const getStatus = (p) =>
  p.stock <= 0 ? "out" : p.stock <= p.lowStockThreshold ? "low" : "in";
export const money = (n) =>
  Number(n).toLocaleString("en-US", { style: "currency", currency: "USD" });
export const nextStock = (stock, type, qty) =>
  type === "in" ? stock + qty : type === "out" ? stock - qty : qty;
const whole = (n) => Number.isSafeInteger(n) && n >= 0;
export function useInventory(currentUser) {
  const { products, categories, error } = useCatalog();
  const [notice, setNotice] = useState(null);
  const counts = { all: products.length, in: 0, low: 0, out: 0, units: 0 };
  for (const p of products) {
    counts[getStatus(p)]++;
    counts.units += p.stock;
  }
  counts.lowout = counts.low + counts.out;
  // All inventory operations write to the shared Products list.
  function commit(original, mode, data = {}) {
    try {
      const latest = loadCatalog();
      const p = latest.products.find((row) => String(row.id) === String(original.id));
      if (!p || JSON.stringify(p) !== JSON.stringify(original))
        return "Product changed. Close this window and select the product again.";
      let next = { ...p, updated: new Date().toISOString() };
      let action,
        details = p.sku + " · " + p.name;
      if (mode === "delete") {
        action = "Deleted product";
        details += " · Removed " + p.stock + " units";
      } else if (mode === "edit") {
        const name = data.name.trim(),
          sku = data.sku.trim().toUpperCase();
        const cat = latest.categories.find((c) => String(c.id) === data.categoryId);
        if (!name || !sku) return "Enter a name and SKU.";
        if (!cat || (!cat.active && cat.id !== p.categoryId)) return "Choose an active category.";
        if (latest.products.some((row) => row.id !== p.id && row.sku.trim().toUpperCase() === sku))
          return "This SKU already exists.";
        if (
          !whole(data.stock) ||
          !whole(data.lowStockThreshold) ||
          !Number.isFinite(data.price) ||
          data.price < 0
        )
          return "Check price, quantity and reorder level.";
        next = {
          ...next,
          name,
          sku,
          categoryId: cat.id,
          price: data.price,
          stock: data.stock,
          lowStockThreshold: data.lowStockThreshold,
        };
        action = "Edited product";
        details +=
          " · " +
          ["name", "sku", "categoryId", "stock", "lowStockThreshold", "price"]
            .filter((k) => p[k] !== next[k])
            .map((k) => k + ": " + p[k] + " → " + next[k])
            .join(", ");
      } else {
        if (
          !Object.hasOwn(MOVEMENT_TYPES, mode) ||
          !whole(data.qty) ||
          (mode !== "adjust" && !data.qty)
        )
          return "Enter a valid whole quantity.";
        const stock = nextStock(p.stock, mode, data.qty);
        if (!whole(stock)) return "Invalid quantity. Available stock: " + p.stock;
        next.stock = stock;
        if (data.image) next.image = data.image;
        action = MOVEMENT_TYPES[mode];
        details +=
          " · " + p.stock + " → " + stock + " units" + (data.note ? " · " + data.note : "");
      }
      persist(
        productKey,
        mode === "delete"
          ? latest.products.filter((row) => row.id !== p.id)
          : latest.products.map((row) => (row.id === p.id ? next : row))
      );
      const logged = logActivity({
        user: currentUser?.name || currentUser?.username || "Local user",
        role: currentUser?.role?.name || String(currentUser?.role ?? ""),
        module: "Inventory",
        action,
        details,
      });
      setNotice({
        logged,
        text: logged
          ? action + " · " + details
          : "Saved, but activity logging failed. Check browser storage.",
      });
      return "";
    } catch {
      return "Could not save. Check browser storage or try a smaller image.";
    }
  }
  return { products, categories, error, counts, commit, notice, setNotice };
}
