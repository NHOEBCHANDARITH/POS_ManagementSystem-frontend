import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  CheckCircle2,
  Circle,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

function ResetPassword() {
  // Form states
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Validation states
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;
  // ResetPassword
  const validatePassword = (value) => {
    if (!value) {
      return "Please enter your new password.";
    }

    if (value.length < 8) {
      return "Password must be at least 8 characters.";
    }

    if (!/[0-9]/.test(value)) {
      return "Password must contain at least one number.";
    }

    if (!/[^A-Za-z0-9\s]/.test(value)) {
      return "Password must contain at least one symbol.";
    }

    return "";
  };
  // Handle password change
  const handlePasswordChange = (event) => {
    setPassword(event.target.value);

    setErrors((previous) => ({
      ...previous,
      password: undefined,
      confirmPassword: undefined,
    }));

    setMessage("");
  };

  // Handle confirm password
  const handleConfirmPasswordChange = (event) => {
    setConfirmPassword(event.target.value);

    setErrors((previous) => ({
      ...previous,
      confirmPassword: undefined,
    }));

    setMessage("");
  };

  // Validate form
  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};
    setMessage("");

    const passwordError = validatePassword(password);

    if (passwordError) {
      newErrors.password = passwordError;
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // TODO: Connect Laravel Reset Password API

    setMessage("Validation passed. Reset password API is not connected.");
  };

  // Shared input style
  const inputClass = `
    h-12 w-full min-w-0 rounded-xl border
    bg-slate-50 pl-11 pr-12
    text-base text-slate-900
    outline-none transition-all duration-200
    placeholder:text-slate-400
    focus:ring-4
    sm:h-13
    dark:bg-slate-900
    dark:text-slate-100
  `;

  const normalBorder = `
    border-slate-300
    hover:border-blue-400
    focus:border-blue-500
    focus:ring-blue-500/10
    dark:border-slate-600
    dark:focus:border-blue-500
  `;

  const errorBorder = `
    border-red-500
    focus:border-red-500
    focus:ring-red-500/10
  `;

  return (
    <main
      className="
        flex min-h-dvh w-full
        items-center justify-center
        bg-[#edf3fc] px-4 py-6 font-sans
        sm:px-6 sm:py-10
        dark:bg-slate-900
      "
    >
      <div className="w-full max-w-135">
        {/* Reset Password Card */}
        <section
          className="
            w-full rounded-2xl border
            border-slate-200 bg-white
            p-5 sm:rounded-3xl sm:p-8 lg:p-10
            shadow-[0_12px_45px_rgba(30,64,175,0.10)]
            dark:border-slate-700 dark:bg-slate-800
          "
        >
          {/* Header */}
          <header className="mb-7 text-center">
            <div
              className="
                mx-auto mb-5 flex size-16
                items-center justify-center
                rounded-2xl bg-blue-50
                text-[#2563eb] sm:size-20
                dark:bg-blue-500/10
                dark:text-blue-400
              "
            >
              <LockKeyhole size={34} strokeWidth={1.8} />
            </div>

            <h1
              className="
                text-[26px] font-bold tracking-tight
                text-[#081a42] sm:text-[30px]
                dark:text-white
              "
            >
              Reset Password
            </h1>

            <p
              className="
                mx-auto mt-3 max-w-sm
                text-sm leading-relaxed
                text-slate-500 dark:text-slate-400
              "
            >
              Create a new password to securely access your staff account.
            </p>
          </header>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* New Password */}
            <div>
              <label
                htmlFor="password"
                className="
                  mb-2 block text-sm font-semibold
                  text-slate-700 dark:text-slate-200
                "
              >
                New Password
                <span className="ml-1 text-red-500">*</span>
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="
                    pointer-events-none absolute
                    left-3.5 top-1/2
                    -translate-y-1/2 text-slate-400
                  "
                  aria-hidden="true"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={password}
                  onChange={handlePasswordChange}
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password
                      ? "password-error password-requirements"
                      : "password-requirements"
                  }
                  required
                  className={`
                    ${inputClass}
                    ${errors.password ? errorBorder : normalBorder}
                  `}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="
                    absolute right-2 top-1/2
                    -translate-y-1/2 rounded-lg p-2
                    text-slate-400 transition
                    hover:bg-blue-50 hover:text-blue-600
                    focus-visible:ring-2
                    focus-visible:ring-blue-500
                    dark:hover:bg-slate-700
                  "
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              {/* Password Error */}
              {errors.password ? (
                <p
                  id="password-error"
                  role="alert"
                  className="mt-2 flex items-center gap-1.5
    text-xs font-medium text-red-600
    dark:text-red-400"
                >
                  <AlertCircle size={14} className="shrink-0" />
                  {errors.password}
                </p>
              ) : password && !validatePassword(password) ? (
                <p
                  id="password-success"
                  aria-live="polite"
                  className="mt-2 flex items-center gap-1.5
                    text-xs font-medium text-emerald-600
                     dark:text-emerald-400"
                >
                  <CheckCircle2 size={14} className="shrink-0" />
                  Password meets all requirements.
                </p>
              ) : null}

              {/* Password Strength Indicator */}
              {/* <div className="mt-3">
                <div aria-hidden="true" className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      className={`
                        h-1.5 rounded-full transition-colors
                        ${
                          level <= strength
                            ? strengthColor
                            : "bg-slate-200 dark:bg-slate-700"
                        }
                      `}
                    />
                  ))}
                </div>
              </div> */}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirm-password"
                className="
                  mb-2 block text-sm font-semibold
                  text-slate-700 dark:text-slate-200
                "
              >
                Confirm New Password
                <span className="ml-1 text-red-500">*</span>
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="
                    pointer-events-none absolute
                    left-3.5 top-1/2
                    -translate-y-1/2 text-slate-400
                  "
                  aria-hidden="true"
                />

                <input
                  id="confirm-password"
                  name="password_confirmation"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  autoComplete="new-password"
                  aria-invalid={Boolean(
                    errors.confirmPassword ||
                    (confirmPassword && !passwordsMatch),
                  )}
                  aria-describedby={
                    errors.password
                      ? "password-error"
                      : password && !validatePassword(password)
                        ? "password-success"
                        : undefined
                  }
                  required
                  className={`
                    ${inputClass}
                    ${
                      errors.confirmPassword ||
                      (confirmPassword && !passwordsMatch)
                        ? errorBorder
                        : passwordsMatch
                          ? `
                            border-emerald-500
                            focus:border-emerald-500
                            focus:ring-emerald-500/10
                          `
                          : normalBorder
                    }
                  `}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirmation password"
                      : "Show confirmation password"
                  }
                  className="
                    absolute right-2 top-1/2
                    -translate-y-1/2 rounded-lg p-2
                    text-slate-400 transition
                    hover:bg-blue-50 hover:text-blue-600
                    focus-visible:ring-2
                    focus-visible:ring-blue-500
                    dark:hover:bg-slate-700
                  "
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {/* Confirm Password Feedback */}
              {errors.confirmPassword ? (
                <p
                  id="confirm-password-feedback"
                  role="alert"
                  className="
                    mt-2 flex items-center gap-1.5
                    text-xs text-red-600
                    dark:text-red-400
                  "
                >
                  <AlertCircle size={14} className="shrink-0" />
                  {errors.confirmPassword}
                </p>
              ) : confirmPassword ? (
                <p
                  id="confirm-password-feedback"
                  aria-live="polite"
                  className={`
                    mt-2 flex items-center gap-1.5 text-xs
                    ${
                      passwordsMatch
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    }
                  `}
                >
                  {passwordsMatch ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <AlertCircle size={14} />
                  )}

                  {passwordsMatch
                    ? "Passwords match."
                    : "Passwords do not match."}
                </p>
              ) : null}
            </div>

            {/* Security Information */}
            <div
              className="
                flex items-start gap-3 rounded-xl
                border border-blue-100 bg-blue-50 p-3.5
                dark:border-blue-500/20
                dark:bg-blue-500/10
              "
            >
              <ShieldCheck
                size={21}
                className="
                  mt-0.5 shrink-0 text-blue-600
                  dark:text-blue-400
                "
              />

              <p
                className="
                  text-xs leading-relaxed text-blue-700
                  dark:text-blue-300
                "
              >
                For your security, existing sessions should be signed out after
                resetting your password.
              </p>
            </div>

            {/* Form Feedback */}
            {message && (
              <div
                role="status"
                className="
                  flex items-start gap-2 rounded-xl
                  border border-blue-200
                  bg-blue-50 p-3 text-sm text-blue-700
                  dark:border-blue-500/30
                  dark:bg-blue-500/10
                  dark:text-blue-300
                "
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                {message}
              </div>
            )}

            {/* Reset Password Button */}
            <button
              type="submit"
              className="
                flex h-12 w-full items-center
                justify-center gap-2 rounded-xl
                bg-linear-to-r
                from-[#2563eb] to-[#1d4ed8]
                px-4 text-base font-semibold text-white
                shadow-md shadow-blue-600/20
                transition-all duration-200
                hover:from-blue-700 hover:to-blue-800
                active:scale-[0.98]
                focus-visible:ring-4
                focus-visible:ring-blue-200
                sm:h-13
              "
            >
              Reset Password
              <ArrowRight size={19} />
            </button>

            {/* Back to Login */}
            <Link
              to="/login"
              className="
                flex min-h-11 items-center
                justify-center gap-2 rounded-xl
                text-sm font-semibold text-blue-600
                transition-all
                hover:bg-blue-50 hover:text-blue-800
                active:scale-[0.98]
                focus-visible:ring-2
                focus-visible:ring-blue-500
                dark:text-blue-400
                dark:hover:bg-blue-500/10
              "
            >
              <ArrowLeft size={17} />
              Back to Login
            </Link>
          </form>

          {/* Card Footer */}
          <footer
            className="
              mt-5 flex items-center justify-center gap-2
              border-t border-slate-200 pt-5
              text-center text-xs text-slate-500
              dark:border-slate-700 dark:text-slate-400
            "
          >
            <ShieldCheck
              size={16}
              className="
                shrink-0 text-blue-600 dark:text-blue-400
              "
            />
            Secure staff account recovery
          </footer>
        </section>

        {/* Page Footer */}
        <footer
          className="
            mt-6 text-center text-xs leading-relaxed
            text-slate-500 dark:text-slate-400
          "
        >
          © {new Date().getFullYear()} PTC Accessories
          <span className="mt-1 block">POS Management System</span>
        </footer>
      </div>
    </main>
  );
}

export default ResetPassword;
