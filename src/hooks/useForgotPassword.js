import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export function useForgotPassword(onPasswordUpdated) {
  const navigate = useNavigate();
  const [step, setStep] = useState("gmail"); 

//  Gmail
  const [email, setEmail] = useState("");

//  OTP
  const [code, setCode] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [countdown, setCountdown] = useState(60);

//  New Password
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  
  const hasMatch = password === confirmPassword;
  const isPasswordValid = hasMatch;

  useEffect(() => {
    if (step !== "otp" || countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [step, countdown]);

  const handleGmailSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await api.post("/password/forgot", { email: email.trim() });
      setCountdown(60);
      setCode("");
      setStep("otp");
    } catch (error) {
      alert(error.response?.data?.message || "Unable to send a reset code. Please try again.");
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    if (code.length < 6) return;
    try {
      const response = await api.post("/password/verify-code", { email: email.trim(), code });
      setResetToken(response.data?.data?.reset_token || "");
      setStep("newPassword");
    } catch (error) {
      alert(error.response?.data?.errors?.code?.[0] || error.response?.data?.message || "The code could not be verified.");
    }
  };

  const handleNewPasswordSubmit = async (e) => {
    e.preventDefault();
    if (!isPasswordValid || password.length < 8 || !/\d/.test(password)) {
      alert("Use at least 8 characters, include a number, and make sure both passwords match.");
      return;
    }
    try {
      await api.post("/password/reset", {
        email: email.trim(),
        reset_token: resetToken,
        password,
        password_confirmation: confirmPassword,
      });
      setPassword("");
      setConfirmPassword("");
      if (onPasswordUpdated) onPasswordUpdated(password);
      navigate("/auth/reset-success", { replace: true });
    } catch (error) {
      alert(error.response?.data?.message || error.response?.data?.errors?.reset_token?.[0] || "Password reset failed. Request a new code and try again.");
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    try {
      await api.post("/password/forgot", { email: email.trim() });
      setCountdown(60);
      setCode("");
    } catch (error) {
      alert(error.response?.data?.message || "Unable to resend the reset code yet.");
    }
  };

  const goToGmailStep = () => setStep("gmail");
  const toggleShowPassword = () => setShowPassword((prev) => !prev);
  const toggleShowConfirm = () => setShowConfirm((prev) => !prev);

  return {
    step,
    email,
    setEmail,
    code,
    setCode,
    countdown,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    showPassword,
    toggleShowPassword,
    showConfirm,
    toggleShowConfirm,
    hasMatch,
    isPasswordValid,
    handleGmailSubmit,
    handleOtpSubmit,
    handleNewPasswordSubmit,
    handleResend,
    goToGmailStep,
  };
}
