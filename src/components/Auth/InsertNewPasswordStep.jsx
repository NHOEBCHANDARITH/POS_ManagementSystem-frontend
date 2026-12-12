import React from "react";

function InsertNewPasswordStep({
  password,
  onPasswordChange,
  confirmPassword,
  onConfirmPasswordChange,
  showPassword,
  onToggleShowPassword,
  showConfirm,
  onToggleShowConfirm,
  hasMinLength,
  hasNumber,
  hasMatch,
  isValid,
  onSubmit,
  onChangeGmailstep,
}) {
  return (
    <>
      {/* Header */}
      <h1 className="text-[28px] font-bold tracking-tight text-[#0f172a]">
        Set New Password
      </h1>
      <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#64748b]">
        Your authorization token has been verified. Create a strong new password
        for your account.
      </p>

      {/* Form */}
      <form onSubmit={onSubmit} className="mt-7 space-y-5">
        {/* New Password */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="new-password"
              className="text-sm font-semibold text-[#1e293b]"
            >
              New Password
            </label>
            <span className="text-sm font-medium text-[#94a3b8]">Required</span>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#94a3b8]">
              <svg
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <input
              id="new-password"
              name="newPassword"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => onPasswordChange(e.target.value)}
              placeholder="Enter new password"
              className="w-full rounded-xl border border-[#e2e8f0] bg-[#f4f6f9] py-3.5 pl-11 pr-11 text-[15px] text-[#1e293b] placeholder-[#94a3b8] outline-none transition focus:border-[#0d5bd9] focus:bg-white focus:ring-2 focus:ring-[#0d5bd9]/15"
            />
            <button
              type="button"
              onClick={onToggleShowPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-4 text-[#94a3b8] transition hover:text-[#475569]"
            >
              {showPassword ? (
                <svg
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" x2="22" y1="2" y2="22" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="confirm-password"
              className="text-sm font-semibold text-[#1e293b]"
            >
              Confirm New Password
            </label>
            <span className="text-sm font-medium text-[#94a3b8]">Required</span>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#94a3b8]">
              <svg
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <input
              id="confirm-password"
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              required
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => onConfirmPasswordChange(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full rounded-xl border border-[#e2e8f0] bg-[#f4f6f9] py-3.5 pl-11 pr-11 text-[15px] text-[#1e293b] placeholder-[#94a3b8] outline-none transition focus:border-[#0d5bd9] focus:bg-white focus:ring-2 focus:ring-[#0d5bd9]/15"
            />
            <button
              type="button"
              onClick={onToggleShowConfirm}
              aria-label={showConfirm ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-4 text-[#94a3b8] transition hover:text-[#475569]"
            >
              {showConfirm ? (
                <svg
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" x2="22" y1="2" y2="22" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-2 space-y-3">
          <button
            onSubmit={onSubmit}
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#0d5bd9] py-3.5 text-[15.5px] font-semibold text-white transition hover:bg-[#0b4ec0] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d5bd9] focus-visible:ring-offset-2"
          >
            <span>Update Password</span>
          </button>

          <button
            type="button"
            onClick={onChangeGmailstep}
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#f3f5f8] py-3.5 text-[15.5px] font-semibold text-[#1e293b] transition hover:bg-[#e9edf3] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d5bd9] focus-visible:ring-offset-2"
          >
            <svg
              aria-hidden="true"
              className="h-[18px] w-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            <span>Return to Forget Password</span>
          </button>
        </div>
      </form>
    </>
  );
}

export default InsertNewPasswordStep;