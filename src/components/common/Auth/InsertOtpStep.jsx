import React from "react";

function InsertOtpStep({
  email,
  code,
  onCodeChange,
  countdown,
  onResend,
  onChangeEmail,
  onSubmit,
  
}) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = String(seconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };
  const check = code.length > 0 && code.length < 6;

  return (
    <form onSubmit={onSubmit}>
      <div className="flex items-start gap-4 rounded-2xl border border-[#bbf7d0] bg-[#ecfdf5] p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#059669] text-white">
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <div>
          <h2 className="text-[15.5px] font-bold text-[#0f172a]">
            Authorization Token Dispatched
          </h2>
          <p className="mt-1 text-[14.5px] leading-relaxed text-[#475569]">
            A secure reset token has been dispatched for{" "}
            <span className="font-mono font-semibold text-[#0d5bd9] break-all">
              {email}
            </span>
            .
          </p>
        </div>
      </div>

      <div className="mt-7">
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="otp-code"
            className="text-sm font-semibold text-[#1e293b]"
          >
            Enter 6-Digit OTP Code
          </label>
          <span className="font-mono text-sm font-medium text-[#64748b]">
            {countdown > 0
              ? `Resend in ${formatTime(countdown)}`
              : "Ready to resend"}
          </span>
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
    id="otp-code"
    name="otpCode"
    type="text"
    inputMode="numeric"
    minLength={6}
    maxLength={6}
    pattern="\d{6}"
    required
    autoFocus
    autoComplete="one-time-code"
    value={code}
    onChange={(e) =>
      onCodeChange(e.target.value.replace(/\D/g, "").slice(0, 6))
    }
    placeholder="Enter 6-digit code"
    className={`w-full rounded-xl border bg-[#f4f6f9] py-3.5 pl-11 pr-4 text-[15px] text-[#1e293b] placeholder-[#94a3b8] outline-none transition focus:bg-white focus:ring-2 
      ${
      check
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
        : "border-[#e2e8f0] focus:border-[#0d5bd9] focus:ring-[#0d5bd9]/15"
    }`}
  />
        </div>

        {/* Action Links */}
        <div className="mt-3.5 flex items-center justify-between text-sm">
          <button
            type="button"
            onClick={onResend}
            disabled={countdown > 0}
            className={
              countdown > 0
                ? "cursor-not-allowed font-medium text-[#94a3b8]"
                : "cursor-pointer font-semibold text-[#0d5bd9] transition hover:underline"
            }
          >
            Resend Authorization Token
          </button>

        </div>
      </div>

      {/* Buttons */}
      <div className="mt-7 space-y-3">
        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#0d5bd9] py-3.5 text-[15.5px] font-semibold text-white transition hover:bg-[#0b4ec0] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d5bd9] focus-visible:ring-offset-2"
        >
          <span>Verify</span>
          <svg
            aria-hidden="true"
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={onChangeEmail}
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
  );
}

export default InsertOtpStep;