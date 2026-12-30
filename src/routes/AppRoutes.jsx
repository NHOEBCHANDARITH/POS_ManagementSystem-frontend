import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

const AuthRoutes = lazy(() => import("./AuthRoutes"));
const POSRoutes = lazy(() => import("./POSRoutes"));
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Authentication */}
      <Route path="/auth/*" element={<Suspense fallback={<RouteLoading />}><AuthRoutes /></Suspense>} />

      {/* Redirect old login URL */}
      <Route
        path="/login"
        element={<Navigate to="/auth/login" replace />}
      />

      {/* Protected POS Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/*" element={<Suspense fallback={<RouteLoading />}><POSRoutes /></Suspense>} />
      </Route>
    </Routes>
  );
}

function RouteLoading() {
  return <div role="status" className="min-h-dvh grid place-items-center text-sm text-slate-600">Loading page…</div>;
}
