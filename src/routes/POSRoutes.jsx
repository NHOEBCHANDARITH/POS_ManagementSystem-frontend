import { lazy, useCallback } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import api from "../services/api";
import { clearAccessToken } from "../services/authService";
import POSStateProvider from "../context/POSStateProvider";
import usePOSState from "../context/usePOSState";
// Layout
import POSLayout from "../Layout/POSLayout";
import { routeModules } from "./routeModules";

// Dashboard

const Register = lazy(routeModules.register);
const Dashboard = lazy(routeModules.dashboard);
const Product = lazy(routeModules.products);
const CategoriesPage = lazy(routeModules.categories);
const InventoryPage = lazy(routeModules.inventory);
const POSCheckout = lazy(routeModules.checkout);
const ProductDetailsPage = lazy(routeModules.productDetails);
const ShoppingCart = lazy(routeModules.cart);
const DiscountTax = lazy(routeModules.discountTax);
const PaymentReceipt = lazy(routeModules.payment);
const SalesHistory = lazy(routeModules.sales);
const SalesReport = lazy(routeModules.reports);
const UsersRolesPage = lazy(routeModules.users);
const SettingsPage = lazy(routeModules.settings);
const ActivityLogsPage = lazy(routeModules.activityLogs);

export default function POSRoutes() {
  const navigate = useNavigate();

  // Handle Logout
  const handleLogout = useCallback(async () => {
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
  }, [navigate]);

  return (
    <POSStateProvider>
    <Routes>
      {/* POS Layout */}
      <Route
        element={
          <WorkspaceLayout onLogout={handleLogout} />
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
          element={<CheckoutRoute />}
        />

        {/* Product Details */}
        <Route
          path="products/:id"
          element={<ProductDetailsRoute />}
        />

        {/* Shopping Cart */}
        <Route
          path="cart"
          element={<ShoppingCartRoute />}
        />

        {/* Discount & Tax */}
        <Route
          path="discount-tax"
          element={<DiscountTaxRoute />}
        />

        {/* Payment */}
        <Route
          path="payment"
          element={<PaymentRoute />}
        />

        {/* Sales History */}
        <Route
          path="sales"
          element={<SalesHistoryRoute />}
        />

        {/* Sales Report */}
        <Route
          path="reports"
          element={
            <SalesReportRoute />
          }
        />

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
    </POSStateProvider>
  );
}

function WorkspaceLayout({ onLogout }) {
  return <POSLayout onLogout={onLogout} />;
}

function CheckoutRoute() {
  const { cart, addToCart } = usePOSState();
  return <POSCheckout cart={cart} addToCart={addToCart} />;
}

function ProductDetailsRoute() {
  const { addToCart } = usePOSState();
  return <ProductDetailsPage addToCart={addToCart} />;
}

function ShoppingCartRoute() {
  const { cart, totals, updateQuantity, removeItem } = usePOSState();
  return <ShoppingCart cart={cart} totals={totals} updateQuantity={updateQuantity} removeItem={removeItem} />;
}

function DiscountTaxRoute() {
  const { cart, totals, adjustments, setAdjustments } = usePOSState();
  return <DiscountTax cart={cart} totals={totals} adjustments={adjustments} setAdjustments={setAdjustments} />;
}

function PaymentRoute() {
  const { cart, totals, receipt, completeSale, newSale } = usePOSState();
  const navigate = useNavigate();
  const handleNewSale = () => {
    newSale();
    navigate("/checkout");
  };
  return <PaymentReceipt cart={cart} totals={totals} receipt={receipt} completeSale={completeSale} newSale={handleNewSale} />;
}

function SalesHistoryRoute() {
  const { transactions, onRefund } = usePOSState();
  return <SalesHistory transactions={transactions} onRefund={onRefund} />;
}

function SalesReportRoute() {
  const { transactions } = usePOSState();
  return <SalesReport transactions={transactions} />;
}
