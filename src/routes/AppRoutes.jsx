import { Routes, Route, Navigate } from "react-router-dom";
import ForgotPasswordPage from "../pages/Auth/ForgotPasswordPage";
import Register from "../pages/Auth/Register";
import POSLayout from "../Layout/POSLayout";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      {/* <Route element={<POSLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/sales" element={<SalesHistory />} />
        <Route path="/reports" element={<SalesReport />} />
        <Route path="/users" element={<Users />} />
        <Route path="/logs" element={<ActivityLogs />} />
        <Route path="/settings" element={<Settings />} />
      </Route> */}
      <Route path="/"  element={<POSLayout/>}>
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
