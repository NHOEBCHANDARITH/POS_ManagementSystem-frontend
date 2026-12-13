import { Routes, Route } from "react-router-dom";
import ForgotPasswordPage from "../pages/Auth/ForgotPasswordPage";
import Register from "../pages/Auth/Register";
import POSLayout from "../Layout/POSLayout";
import SalesWorkspace from "../Layout/SalesWorkspace";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/" element={<POSLayout />}>
        <Route path="/dashboard" element={<h1>Dashboard</h1>} />
        <Route path="/products" element={<h1>Products</h1>} />
        <Route path="/categories" element={<h1>Categories</h1>} />
        <Route path="/inventory" element={<h1>Inventory</h1>} />
        <Route path="/checkout" element={<SalesWorkspace page="checkout" />} />
        <Route path="/products/:id" element={<SalesWorkspace page="product-details" />} />
        <Route path="/cart" element={<SalesWorkspace page="cart" />} />
        <Route path="/discount-tax" element={<SalesWorkspace page="discount-tax" />} />
        <Route path="/payment" element={<SalesWorkspace page="payment" />} />
        <Route path="/sales" element={<SalesWorkspace page="history" />} />
        <Route path="/reports" element={<SalesWorkspace page="report" />} />
        <Route path="/users" element={<h1>Users</h1>} />
        <Route path="/logs" element={<h1>Activity Logs</h1>} />
        <Route path="/settings" element={<h1>Settings</h1>} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
