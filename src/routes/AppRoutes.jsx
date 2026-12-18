import { Routes, Route, Navigate } from "react-router-dom";
import ForgotPasswordPage from "../pages/Auth/ForgotPasswordPage";
import Register from "../pages/Auth/Register";
import POSLayout from "../Layout/POSLayout";
import Loginpage from "../pages/Auth/Loginpage";
import VerifyOTP from "../pages/Auth/VerifyOTP";
import ResetPassword from "../pages/Auth/ResetPassword";
import ResetSuccess from "../pages/Auth/ResetSuccess";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Loginpage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="verify-otp" element={<VerifyOTP />} />
      <Route path="reset-password" element={<ResetPassword />} />
      <Route path="reset-success" element={<ResetSuccess />} />
      <Route path="/" element={<POSLayout />}>
        <Route path="/dashboard" element={<h1>Dashboard</h1>} />
        <Route path="/products" element={<h1>Products</h1>} />
        <Route path="/categories" element={<h1>Categories</h1>} />
        <Route path="/inventory" element={<h1>Inventory</h1>} />
        <Route path="/checkout" element={<h1>Checkout</h1>} />
        <Route path="/sales" element={<h1>Sales History</h1>} />
        <Route path="/reports" element={<h1>Sales Report</h1>} />
        <Route path="/users" element={<h1>Users</h1>} />
        <Route path="/logs" element={<h1>Activity Logs</h1>} />
        <Route path="/settings" element={<h1>Settings</h1>} />
      </Route>
      {/* Unknown Route */}
    </Routes>
  );
}

export default AppRoutes;
