import { Routes, Route, Navigate } from "react-router-dom";

// Auth Pages
import Loginpage from "../pages/Auth/Loginpage";
import ForgotPasswordPage from "../pages/Auth/ForgotPasswordPage";
import VerifyOTP from "../pages/Auth/VerifyOTP";
import ResetSuccess from "../pages/Auth/ResetSuccess";
import ResetPassword from "../pages/Auth/ResetPassword";

export default function AuthRoutes() {
  return (
    <Routes>
      {/* Default Route */}
      <Route index element={<Navigate to="login" replace />} />

      {/* Login */}
      <Route path="login" element={<Loginpage />} />

      {/* Forgot Password */}
      <Route
        path="forgot-password"
        element={<ForgotPasswordPage />}
      />

      {/* Verify OTP */}
      <Route path="verify-otp" element={<VerifyOTP />} />

      {/* Reset Password */}
      <Route path="reset-password" element={<ResetPassword />} />

      {/* Reset Success */}
      <Route path="reset-success" element={<ResetSuccess />} />

      {/* Unknown Route */}
      <Route
        path="*"
        element={<Navigate to="/auth/login" replace />}
      />
    </Routes>
  );
}
