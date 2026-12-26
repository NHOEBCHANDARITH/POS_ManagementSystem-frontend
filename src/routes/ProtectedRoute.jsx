import { Navigate, Outlet } from "react-router-dom";
import { getAccessToken } from "../services/authService";

export default function ProtectedRoute() {
  const token = getAccessToken();

  if (!token) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
}
