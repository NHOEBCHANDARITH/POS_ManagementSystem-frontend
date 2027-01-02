import { useState, useEffect } from "react";

export function useForgotPassword(onPasswordUpdated) {
  const [step, setStep] = useState("gmail"); 

//  Gmail
  const [email, setEmail] = useState("");

//  OTP
  const [code, setCode] = useState("");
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

  const handleGmailSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setCountdown(60);
    setCode("");
    setStep("otp");
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (code.length < 6) return;
    setStep("newPassword");
  };

const handleNewPasswordSubmit = (e) => {
  e.preventDefault();

  if (!isPasswordValid) {
    alert("Pleace cheak you password again is not matching.");
    setPassword("");
    setConfirmPassword("");
    return;
  }
  setPassword("");
  setConfirmPassword("");
  alert("Password update successfully!");

  if (onPasswordUpdated) onPasswordUpdated(password);
};

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(60);
    setCode("");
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