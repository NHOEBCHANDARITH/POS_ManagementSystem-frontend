import { useCallback, useEffect, useState } from "react";
import { listProducts } from "../services/productService";
import { listCategories } from "../services/categoryService";
import { getCachedRequest, requestKey } from "../services/requestDeduper";

// ========================================
// STORAGE CONFIGURATION
// ========================================

export const pageSize = 6;

// Generate Category Code
export const codeFor = (n) => "CAT-" + String(n).padStart(3, "0");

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

export function useCatalog() {
  const [catalog, setCatalog] = useState(() => {
    const products = getCachedRequest(requestKey("products", { per_page: 100 }), { allowStale: true });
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
  const reload = useCallback(async (isActive = () => true) => {
    setCatalog((previous) => previous.error ? { ...previous, error: null } : previous);
    try {
      const [products, categories] = await Promise.all([listProducts(), listCategories()]);
      if (isActive()) setCatalog({ products, categories, loading: false, loaded: true, error: null });
    } catch (error) {
      if (isActive()) setCatalog((previous) => ({ ...previous, loading: false, error }));
    }
  }, []);
  useEffect(() => {
    let active = true;
    reload(() => active);
    return () => { active = false; };
  }, [reload]);
  return { ...catalog, reload };
}
