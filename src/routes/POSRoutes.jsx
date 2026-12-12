import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import POSLayout from "../Layout/POSLayout";

const POSRoutes = () => {
  return (
    <Routes>
      <Route element={<POSLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<h1>Dashboard</h1>} />
        <Route path="products" element={<h1>Products</h1>} />
        <Route path="categories" element={<h1>Categories</h1>} />
        <Route path="inventory" element={<h1>Inventory</h1>} />
        <Route path="checkout" element={<h1>POS Checkout</h1>} />
        <Route path="sales" element={<h1>Sales History</h1>} />
        <Route path="reports" element={<h1>Sales Report</h1>} />
        <Route path="users" element={<h1>Users & Roles</h1>} />
        <Route path="logs" element={<h1>Activity Logs</h1>} />
        <Route path="settings" element={<h1>Settings</h1>} />
      </Route>
    </Routes>
  );
};

export default POSRoutes;
