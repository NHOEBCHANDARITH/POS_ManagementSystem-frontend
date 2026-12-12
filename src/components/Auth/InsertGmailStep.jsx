import React from "react";

function InsertGmailStep({ email, onEmailChange, onSubmit }) {
  return (
    <>
      {/* Header */}
      <h1 className="text-[28px] font-bold tracking-tight text-[#0f172a]">
        Forgot Password?
      </h1>
      <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#64748b]">
        Enter your registered Gmail address to receive a secure authorization
        reset token.
      </p>

      {/* Gmail Form */}
      <form onSubmit={onSubmit} className="mt-7">
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="employee-gmail"
            className="text-sm font-semibold text-[#1e293b]"
          >
            Gmail 
          </label>
          <span className="text-sm font-medium text-[#94a3b8]">Required</span>
        </div>

        {/* Input */}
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
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>
          <input
            id="employee-gmail"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            autoComplete="email"
            placeholder="you@gmail.com"
            className="w-full rounded-xl border border-[#e2e8f0] bg-[#f4f6f9] py-3.5 pl-11 pr-4 text-[15px] text-[#1e293b] placeholder-[#94a3b8] outline-none transition focus:border-[#0d5bd9] focus:bg-white focus:ring-2 focus:ring-[#0d5bd9]/15"
          />
        </div>

        {/* Info Banner */}
        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] px-5 py-4">
          <svg
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-[#0d5bd9]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <p className="text-[14.5px] leading-relaxed text-[#475569]">
            Authorization tokens expire in{" "}
            <span className="font-semibold text-[#0f172a]">15 minutes</span>. If
            your terminal session is locked after 3 failed attempts, contact
            your Floor Lead.
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-7 space-y-3">
          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#0d5bd9] py-3.5 text-[15.5px] font-semibold text-white transition hover:bg-[#0b4ec0] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d5bd9] focus-visible:ring-offset-2"
          >
            <span>Send Reset Token</span>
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
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
          </button>

          <button
            type="button"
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
            <span>Return to Login</span>
          </button>
        </div>
      </form>
    </>
  );
}

export default InsertGmailStep;