import { useEffect, useState } from "react";

// ========================================
// STORAGE CONFIGURATION
// ========================================

export const storageKey = "ptc-pos.categories.v1";
export const productKey = "ptc-pos.products.v1";

export const pageSize = 6;

// Generate Category Code
export const codeFor = (n) => "CAT-" + String(n).padStart(3, "0");

// ========================================
// INITIAL CATEGORIES
// ========================================

const seed = [
  "Mechanical Keyboards",
  "Gaming Mice",
  "Headsets",
  "Mouse Pads",
  "Gaming Monitors",
  "Accessories",
  "Speakers",
  "Webcams",
].map((name, i) => ({
  id: i + 1,
  name,
  code: codeFor(i + 1),
  active: i !== 5,
  updated: "Dec 19, 2026",
  image: "",
  description: "",
}));

// ========================================
// INITIAL PRODUCTS
// ========================================

const samples = [
  ["KB-001", "Mechanical Keyboard", 1, 69, 14, 5],
  ["EL-001", "Wireless Mouse", 2, 25, 15, 5],
  ["HS-001", "Gaming Headset", 3, 49, 0, 4],
  ["MP-001", "Extended Mouse Pad", 4, 16, 9, 3],
  ["MN-001", "27-inch Gaming Monitor", 5, 219, 2, 3],
  ["AC-002", "USB-C Cable (2m)", 6, 12.5, 3, 10],
  ["SP-001", "Desktop Speakers", 7, 35, 10, 3],
  ["WC-001", "HD Webcam", 8, 39, 8, 4],
].map(([sku, name, categoryId, price, stock, lowStockThreshold], i) => ({
  id: i + 1,
  sku,
  name,
  categoryId,
  price,
  stock,
  lowStockThreshold,
}));

// ========================================
// SHARED TAILWIND CSS STYLES
// ========================================

// Card & Table Container
export const panel = `
  rounded-2xl
  border border-slate-200
  bg-white shadow-sm
  dark:border-slate-700
  dark:bg-slate-800
`;

// Input & Select
export const field = `
  min-h-11 w-full
  rounded-lg
  border border-slate-300
  bg-transparent
  px-3 py-2
  text-sm font-normal
  outline-none
  focus:border-blue-500
  focus:ring-2
  focus:ring-blue-500/20
  dark:border-slate-600
  dark:bg-slate-900
`;

// Primary Button
export const primary = `
  inline-flex min-h-11
  items-center justify-center
  gap-2 rounded-lg
  bg-blue-600 px-4
  text-sm font-semibold
  text-white shadow-sm
  hover:bg-blue-700
  disabled:opacity-50
`;

// Secondary & Action Button
export const button = `
  inline-flex min-h-9 min-w-9
  items-center justify-center
  rounded-lg
  border border-slate-200
  hover:bg-slate-100
  disabled:opacity-40
  dark:border-slate-600
  dark:hover:bg-slate-700
`;

// ========================================
// READ DATA FROM LOCAL STORAGE
// ========================================

function read(key, fallback) {
  const raw = localStorage.getItem(key);

  if (raw === null) {
    return fallback;
  }

  const rows = JSON.parse(raw);

  if (!Array.isArray(rows)) {
    throw Error("Invalid catalog");
  }

  return rows;
}

// ========================================
// LOAD PRODUCTS AND CATEGORIES
// ========================================

export function loadCatalog() {
  // Get Categories
  const categories = read(storageKey, seed);

  // Get Products
  const products = read(
    productKey,
    samples.filter((p) => categories.some((c) => String(c.id) === String(p.categoryId)))
  );

  // Count Products by Category
  const counts = new Map();

  for (const p of products) {
    const key = String(p.categoryId);

    counts.set(key, (counts.get(key) || 0) + 1);
  }

  return {
    products,

    categories: categories.map((c) => ({
      ...c,
      products: counts.get(String(c.id)) || 0,
    })),
  };
}

// ========================================
// ERROR HANDLING
// ========================================

function snapshot() {
  try {
    return loadCatalog();
  } catch {
    return {
      products: [],
      categories: [],
      error: true,
    };
  }
}

// ========================================
// CUSTOM REACT HOOK
// ========================================

export function useCatalog() {
  const [catalog, setCatalog] = useState(snapshot);

  useEffect(() => {
    const refresh = () => {
      setCatalog(snapshot());
    };

    // Listen for changes from other browser tabs
    window.addEventListener("storage", refresh);

    // Listen for changes in the current tab
    window.addEventListener("catalog-change", refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("catalog-change", refresh);
    };
  }, []);

  return catalog;
}

// ========================================
// SAVE DATA TO LOCAL STORAGE
// ========================================

export function persist(key, rows) {
  localStorage.setItem(key, JSON.stringify(rows));

  window.dispatchEvent(new Event("catalog-change"));
}
