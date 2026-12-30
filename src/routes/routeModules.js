export const routeModules = {
  dashboard: () => import("../pages/Dashboard/Dashboard"),
  products: () => import("../pages/Products/Product"),
  categories: () => import("../pages/Categories/CategoriesPage"),
  inventory: () => import("../pages/Inventory/InventoryPage"),
  checkout: () => import("../pages/POS/POSCheckout"),
  productDetails: () => import("../pages/POS/ProductDetailsPage"),
  cart: () => import("../pages/POS/ShoppingCart"),
  discountTax: () => import("../pages/POS/DiscountTax"),
  payment: () => import("../pages/POS/PaymentReceipt"),
  sales: () => import("../pages/Sales/SalesHistory"),
  reports: () => import("../pages/Sales/SalesReport"),
  users: () => import("../pages/Users/UsersRolesPage"),
  register: () => import("../pages/Auth/Register"),
  activityLogs: () => import("../pages/ActivityLogs/ActivityLogsPage"),
  settings: () => import("../pages/Settings/SettingsPage"),
};

const routeByPath = {
  "/dashboard": "dashboard",
  "/products": "products",
  "/categories": "categories",
  "/inventory": "inventory",
  "/checkout": "checkout",
  "/cart": "cart",
  "/discount-tax": "discountTax",
  "/payment": "payment",
  "/sales": "sales",
  "/reports": "reports",
  "/users": "users",
  "/users/create": "register",
  "/activity-logs": "activityLogs",
  "/logs": "activityLogs",
  "/settings": "settings",
};

export function preloadRoute(path) {
  const key = routeByPath[path] || (path.startsWith("/products/") ? "productDetails" : null);
  if (key) {
    void routeModules[key]().catch((error) => console.error(`Route preload failed for ${key}:`, error));
  }
}
