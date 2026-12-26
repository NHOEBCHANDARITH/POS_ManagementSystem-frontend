import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import ForgotPasswordPage from "../pages/Auth/ForgotPasswordPage";
import Register from "../pages/Auth/Register";
import POSLayout from "../Layout/POSLayout";
import Loginpage from "../pages/Auth/Loginpage";
import VerifyOTP from "../pages/Auth/VerifyOTP";
import ResetPassword from "../pages/Auth/ResetPassword";
import ResetSuccess from "../pages/Auth/ResetSuccess";
import POSCheckout from "../pages/POS/POSCheckout";
import ProductDetailsPage from "../pages/POS/ProductDetailsPage";
import ShoppingCart from "../pages/POS/ShoppingCart";
import DiscountTax from "../pages/POS/DiscountTax";
import PaymentReceipt from "../pages/POS/PaymentReceipt";
import SalesHistory from "../pages/Sales/SalesHistory";
import SalesReport from "../pages/Sales/SalesReport";
import usePOS from "../hooks/usePOS";
import Product from "../pages/Products/product";
import UsersRolesPage from "../pages/Users/UsersRolesPage";
import Dashboard from "../pages/Dashboard/Dashboard";
import CategoriesPage from "../pages/Categories/CategoriesPage";
import InventoryPage from "../pages/Inventory/InventoryPage";
import SettingsPage from "../pages/Settings/SettingsPage";
import ActivityLogsPage from "../pages/ActivityLogs/ActivityLogsPage";
function AppRoutes() {
  const navigate = useNavigate();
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

  const handleNewSale = () => {
    newSale();
    navigate("/checkout");
  };
  // Handle Logout
  const handleLogout = async () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");

      navigate("/login", { replace: true });

      return true;
    } catch (error) {
      console.error("Logout failed:", error);
      return false;
    }
  };
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Loginpage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="verify-otp" element={<VerifyOTP />} />
      <Route path="reset-password" element={<ResetPassword />} />
      <Route path="reset-success" element={<ResetSuccess />} />
      <Route path="/" element={<POSLayout cartCount={cartCount} onLogout={handleLogout} />}>
        <Route index element={<Navigate to="/checkout" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Product />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="checkout" element={<POSCheckout cart={cart} addToCart={addToCart} />} />
        <Route path="products/:id" element={<ProductDetailsPage addToCart={addToCart} />} />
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

        <Route
          path="sales"
          element={<SalesHistory transactions={transactions} onRefund={onRefund} />}
        />
        <Route path="reports" element={<SalesReport transactions={transactions} />} />
        <Route path="/users" element={<UsersRolesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/activity-logs" element={<ActivityLogsPage />} />
      </Route>
    </Routes>
  );
}
export default AppRoutes;
