import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Loginpage from "../pages/Auth/Loginpage";
import Register from "../pages/Auth/Register";
import ForgotPasswordPage from "../pages/Auth/ForgotPasswordPage";
import VerifyOTP from "../pages/Auth/VerifyOTP";
const AuthRoutes = () => {
  return (
    <Routes>
      <Route index element={<Navigate to="login" replace />} />
      <Route path="login" element={<Loginpage />} />
      <Route path="register" element={<Register />} />
      <Route path="forgot-password" element={<ForgotPasswordPage />} />
      <Route path="reset-password" element={<ResetPassword />} />
      <Route path="verify-otp" element={<VerifyOTP />} />
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
};

export default AuthRoutes;
