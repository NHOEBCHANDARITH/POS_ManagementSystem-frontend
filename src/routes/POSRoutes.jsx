import {
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import Register from "../pages/Auth/Register";
import api from "../services/api";
import { clearAccessToken } from "../services/authService";
// Custom Hook
import usePOS from "../hooks/usePOS";

// Layout
import POSLayout from "../Layout/POSLayout";

// Dashboard
import Dashboard from "../pages/Dashboard/Dashboard";

// Product Management
import Product from "../pages/Products/product";
import CategoriesPage from "../pages/Categories/CategoriesPage";
import InventoryPage from "../pages/Inventory/InventoryPage";

// POS Checkout
import POSCheckout from "../pages/POS/POSCheckout";
import ProductDetailsPage from "../pages/POS/ProductDetailsPage";
import ShoppingCart from "../pages/POS/ShoppingCart";
import DiscountTax from "../pages/POS/DiscountTax";
import PaymentReceipt from "../pages/POS/PaymentReceipt";

// Sales
import SalesHistory from "../pages/Sales/SalesHistory";
import SalesReport from "../pages/Sales/SalesReport";

// System Management
import UsersRolesPage from "../pages/Users/UsersRolesPage";
import SettingsPage from "../pages/Settings/SettingsPage";
import ActivityLogsPage from "../pages/ActivityLogs/ActivityLogsPage";

export default function POSRoutes() {
  const navigate = useNavigate();

  // POS Hook
  const {
    cart,
    cartCount,
    totals,
    adjustments,
    setAdjustments,
    transactions,
    receipt,
    addToCart,
    updateQuantity,
    removeItem,
    completeSale,
    newSale,
    onRefund,
  } = usePOS();

  // Handle New Sale
  const handleNewSale = () => {
    newSale();
    navigate("/checkout");
  };

  // Handle Logout
  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (error) {
      console.error("Logout API failed:", error);
    } finally {
      clearAccessToken();
      localStorage.removeItem("token");
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user");
      sessionStorage.removeItem("auth_token");

      navigate("/auth/login", { replace: true });
    }

    return true;
  };

  return (
    <Routes>
      {/* POS Layout */}
      <Route
        element={
          <POSLayout
            cartCount={cartCount}
            onLogout={handleLogout}
          />
        }
      >
        {/* Default Page */}
        <Route
          index
          element={<Navigate to="/checkout" replace />}
        />

        {/* Dashboard */}
        <Route path="dashboard" element={<Dashboard />} />

        {/* Products */}
        <Route path="products" element={<Product />} />

        {/* Categories */}
        <Route path="categories" element={<CategoriesPage />} />

        {/* Inventory */}
        <Route path="inventory" element={<InventoryPage />} />

        {/* POS Checkout */}
        <Route
          path="checkout"
          element={
            <POSCheckout
              cart={cart}
              addToCart={addToCart}
            />
          }
        />

        {/* Product Details */}
        <Route
          path="products/:id"
          element={
            <ProductDetailsPage
              addToCart={addToCart}
            />
          }
        />

        {/* Shopping Cart */}
        <Route
          path="cart"
          element={
            <ShoppingCart
              cart={cart}
              totals={totals}
              updateQuantity={updateQuantity}
              removeItem={removeItem}
            />
          }
        />

        {/* Discount & Tax */}
        <Route
          path="discount-tax"
          element={
            <DiscountTax
              cart={cart}
              totals={totals}
              adjustments={adjustments}
              setAdjustments={setAdjustments}
            />
          }
        />

        {/* Payment */}
        <Route
          path="payment"
          element={
            <PaymentReceipt
              cart={cart}
              totals={totals}
              receipt={receipt}
              completeSale={completeSale}
              newSale={handleNewSale}
            />
          }
        />

        {/* Sales History */}
        <Route
          path="sales"
          element={
            <SalesHistory
              transactions={transactions}
              onRefund={onRefund}
            />
          }
        />

        {/* Sales Report */}
        <Route
          path="reports"
          element={
            <SalesReport transactions={transactions} />
          }
        />

        {/* Users & Roles */}
        <Route path="users" element={<UsersRolesPage />} />

        {/* Users & Roles */}
        <Route path="users" element={<UsersRolesPage />} />

        {/* Register New Staff */}
        <Route path="users/create" element={<Register />} />

        {/* Activity Logs */}
        <Route
          path="activity-logs"
          element={<ActivityLogsPage />}
        />

        {/* Support existing Sidebar URL */}
        <Route
          path="logs"
          element={<Navigate to="/activity-logs" replace />}
        />

        {/* Settings */}
        <Route path="settings" element={<SettingsPage />} />

        {/* Page Not Found */}
        <Route
          path="*"
          element={<h1>404 - Page Not Found</h1>}
        />
      </Route>
    </Routes>
  );
}
