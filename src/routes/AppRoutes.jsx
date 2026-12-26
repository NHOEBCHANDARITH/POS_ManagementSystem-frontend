import { Routes, Route, Navigate } from "react-router-dom";

import AuthRoutes from "./AuthRoutes";
import POSRoutes from "./POSRoutes";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Authentication */}
      <Route path="/auth/*" element={<AuthRoutes />} />

      {/* Redirect old login URL */}
      <Route
        path="/login"
        element={<Navigate to="/auth/login" replace />}
      />

      {/* POS Management */}
      <Route path="/*" element={<POSRoutes />} />
      {/* Protected POS Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/*" element={<POSRoutes />} />
      </Route>
    </Routes>
  );
}
