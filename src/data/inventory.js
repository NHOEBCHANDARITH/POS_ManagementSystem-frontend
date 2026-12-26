// Mock data + display config for the Inventory page.
// Replace `initialProducts` with an API call (see src/hooks/useInventory.js) when you wire up your backend.

export const CATEGORIES = ["Laptops & PCs", "Monitors", "Keyboards & Mice", "Storage & SSDs", "Cables & Chargers"];

export const MOVEMENT_TYPES = [
  { key: "in", label: "Stock In (+)", hint: "Supplier delivery" },
  { key: "out", label: "Stock Out (−)", hint: "Counter sale / write-off" },
  { key: "adjust", label: "Adjustment (=)", hint: "Set to counted quantity" },
];

// Status tabs above the table. `status: null` means "All".
export const STATUS_TABS = [
  { key: "all", label: "All", status: null },
  { key: "in", label: "In Stock", status: "in" },
  { key: "low", label: "Low Stock", status: "low" },
  { key: "out", label: "Out of Stock", status: "out" },
];

export const STATUS = {
  in: { label: "In Stock", dot: "bg-emerald-500", pill: "bg-emerald-50 text-emerald-700" },
  low: { label: "Low Stock", dot: "bg-amber-500", pill: "bg-amber-100 text-amber-800" },
  out: { label: "Out of Stock", dot: "bg-red-500", pill: "bg-red-100 text-red-700" },
};

export const SYNC_INFO = "Synced with Counters 1–3";
export const CATALOG_INFO = "Laptops, monitors & accessories";

export const initialProducts = [
  { id: 1, name: "ASUS ROG Strix G16", sku: "SKU-LAP-101", category: "Laptops & PCs", icon: "laptop", qty: 2, reorderAt: 5, price: 1490, updated: "2026-12-18", image: null },
  { id: 2, name: 'LG 27" 4K IPS Monitor', sku: "SKU-MON-204", category: "Monitors", icon: "monitor", qty: 14, reorderAt: 5, price: 380, updated: "2026-12-17", image: null },
  { id: 3, name: "Logitech MX Master 3S", sku: "SKU-PER-308", category: "Keyboards & Mice", icon: "mouse", qty: 0, reorderAt: 6, price: 99, updated: "2026-12-18", image: null },
  { id: 4, name: "Keychron K2 Pro Mechanical", sku: "SKU-PER-312", category: "Keyboards & Mice", icon: "keyboard", qty: 21, reorderAt: 6, price: 115, updated: "2026-12-16", image: null },
  { id: 5, name: "Samsung 990 PRO 2TB NVMe", sku: "SKU-SSD-405", category: "Storage & SSDs", icon: "chip", qty: 3, reorderAt: 5, price: 169, updated: "2026-12-18", image: null },
  { id: 6, name: "UGREEN 100W GaN Charger", sku: "SKU-CAB-510", category: "Cables & Chargers", icon: "bolt", qty: 48, reorderAt: 10, price: 49, updated: "2026-12-15", image: null },
];
