import { useRef, useState } from "react";
import { loginStaff } from "../services/authService";

export default function useLogin(onSuccess) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const submitting = useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting.current) return;

    setMessage("");
    setSuccess(false);

    const nextErrors = {};

    if (!identifier.trim()) {
      nextErrors.identifier = "Enter your username or staff ID.";
    }

    if (!password) {
      nextErrors.password = "Enter your password.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) return;

    submitting.current = true;
    setIsLoading(true);

    try {
      const data = await loginStaff({
        identifier: identifier.trim(),
        password,
      });

      setSuccess(true);
      setPassword("");
      setMessage(data.message || "Login successful.");

      onSuccess?.(data);
    } catch (error) {
      setSuccess(false);

      setMessage(
        error instanceof TypeError
          ? "Cannot connect to the backend server."
          : error.message,
      );

      if (error.errors) {
        setErrors({
          identifier: error.errors.identifier?.[0],
          password: error.errors.password?.[0],
        });
      }
    } finally {
      submitting.current = false;
      setIsLoading(false);
    }
  }

  return {
    identifier,
    setIdentifier,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    isLoading,
    errors,
    message,
    success,
    handleSubmit,
  };
}
