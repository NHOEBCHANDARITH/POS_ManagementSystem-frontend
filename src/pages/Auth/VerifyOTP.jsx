import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Mail,
  Clock3,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  LockKeyhole,
} from "lucide-react";

const RESEND_SECONDS = 60;

function VerifyOTP() {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const inputRefs = useRef([]);
  const [timeLeft, setTimeLeft] = useState(RESEND_SECONDS);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  // Verify OTP
  const handleOTPChange = (event, index) => {
    const value = event.target.value.replace(/\D/g, "").slice(-1);

    const newOtp = [...otp];
    newOtp[index] = value;

    setOtp(newOtp);
    setMessage("");
    setMessageType("");

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();

    const pastedData = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedData) return;

    const newOtp = Array(6).fill("");

    pastedData.split("").forEach((digit, index) => {
      newOtp[index] = digit;
    });

    setOtp(newOtp);
    setMessage("");
    setMessageType("");

    inputRefs.current[Math.min(pastedData.length, 5)]?.focus();
  };
  const handleVerify = (event) => {
    event.preventDefault();

    const otpCode = otp.join("");

    if (!/^\d{6}$/.test(otpCode)) {
      setMessage("Please enter the complete 6-digit code.");
      setMessageType("error");
      return;
    }

    // TODO: Connect Laravel Verify OTP API
    setMessage("Code entered. Verification API is not connected.");
    setMessageType("info");
  };
  // Resend OTP
  const handleResend = () => {
    if (timeLeft > 0) return;

    // TODO: Connect Laravel resend OTP API
    setOtp("");
    setTimeLeft(RESEND_SECONDS);
    setMessage("Demo timer restarted. Resend API is not connected.");
    setMessageType("info");
  };

  // Format countdown time
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  return (
    <main
      className="
        flex min-h-dvh w-full items-center justify-center
        bg-[#edf3fc] px-4 py-8 font-sans
        sm:px-6 sm:py-10
        dark:bg-slate-900
      "
    >
      <div className="w-full max-width: 480px;">
        {/* OTP Card */}
        <section
          className="
            w-full rounded-3xl border border-slate-200
            bg-white p-6
            shadow-[0_12px_45px_rgba(30,64,175,0.10)]
            sm:p-8 lg:p-10
            dark:border-slate-700 dark:bg-slate-800
          "
        >
          {/* Header */}
          <header className="mb-6 text-center">
            <div
              className="
                mx-auto mb-5 flex size-16
                items-center justify-center rounded-2xl
                bg-blue-50 text-[#2563eb]
                sm:size-20
                dark:bg-blue-500/10 dark:text-blue-400
              "
            >
              <ShieldCheck size={34} strokeWidth={1.8} />
            </div>

            <h1
              className="
                text-[26px] font-bold tracking-tight
                text-[#081a42] sm:text-[30px]
                dark:text-white
              "
            >
              Verify Your Identity
            </h1>

            <p
              className="
                mx-auto mt-3 max-w-sm text-sm
                leading-relaxed text-slate-500
                dark:text-slate-400
              "
            >
              Enter the 6-digit verification code sent to your registered email
              address.
            </p>
          </header>

          {/* Email Information */}
          <div
            className="
              mb-6 flex items-center gap-3
              rounded-xl border border-slate-200
              bg-slate-50 p-4
              dark:border-slate-700 dark:bg-slate-900/50
            "
          >
            <div
              className="
                flex size-11 shrink-0 items-center
                justify-center rounded-xl
                bg-blue-100 text-blue-600
                dark:bg-blue-500/15 dark:text-blue-400
              "
            >
              <Mail size={21} />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Verification code sent to
              </p>

              <p
                className="
                  mt-1 wrap-break-word text-sm font-semibold
                  text-slate-800 dark:text-slate-200
                "
              >
                Your registered email
              </p>
            </div>
          </div>

          {/* OTP Form */}
          <form onSubmit={handleVerify} noValidate className="space-y-5">
            {/* OTP Input */}
            <div>
              <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                One-Time Password (OTP)
              </p>

              <div className="grid grid-cols-6 gap-2 sm:gap-3">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(element) => {
                      inputRefs.current[index] = element;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    value={digit}
                    onChange={(event) => handleOTPChange(event, index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    onPaste={handlePaste}
                    onFocus={(event) => event.target.select()}
                    aria-label={`OTP digit ${index + 1}`}
                    className={`
                    h-12 w-full min-w-0
                    rounded-xl border
                    text-center text-xl font-bold
                    outline-none transition-all
                    sm:h-15 sm:text-2xl

                    focus:border-blue-500
                    focus:ring-4
                    focus:ring-blue-500/10

                    ${
                      digit
                        ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                        : "border-slate-300 bg-slate-50 text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                    }
                `}
                  />
                ))}
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="flex items-center justify-between gap-2">
              <div
                className="
                  flex items-center gap-1.5 text-xs
                  text-slate-500 sm:text-sm
                  dark:text-slate-400
                "
              >
                <Clock3 size={16} />
                Resend available in
              </div>

              <strong
                className={`
                  text-sm font-semibold tabular-nums
                  ${
                    timeLeft <= 10
                      ? "text-red-500"
                      : "text-blue-600 dark:text-blue-400"
                  }
                `}
              >
                {formatTime(timeLeft)}
              </strong>
            </div>

            {/* Resend Button */}
            <button
              type="button"
              onClick={handleResend}
              disabled={timeLeft > 0}
              className="
                flex min-h-10 w-full items-center
                justify-center gap-2 rounded-lg
                text-sm font-semibold text-blue-600
                transition-all
                enabled:hover:bg-blue-50
                enabled:active:scale-[0.98]
                focus-visible:ring-2 focus-visible:ring-blue-500
                disabled:cursor-not-allowed
                disabled:text-slate-400
                dark:text-blue-400
                dark:enabled:hover:bg-blue-500/10
                dark:disabled:text-slate-500
              "
            >
              <RefreshCw size={16} />
              Resend Verification Code
            </button>

            {/* Feedback Message */}
            {message && (
              <div
                id="otp-message"
                role={messageType === "error" ? "alert" : "status"}
                className={`
                  flex items-start gap-2 rounded-xl
                  border p-3 text-sm leading-relaxed

                  ${
                    messageType === "error"
                      ? `border-red-200 bg-red-50 text-red-600
                         dark:border-red-500/30
                         dark:bg-red-500/10`
                      : `border-blue-200 bg-blue-50 text-blue-700
                         dark:border-blue-500/30
                         dark:bg-blue-500/10
                         dark:text-blue-400`
                  }
                `}
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" />

                <span>{message}</span>
              </div>
            )}

            {/* Verify Button */}
            <button
              type="submit"
              className="
                flex h-12 w-full items-center
                justify-center gap-2 rounded-xl
                bg-linear-to-r from-[#2563eb] to-[#1d4ed8]
                px-4 text-base font-semibold text-white
                shadow-md shadow-blue-600/20
                transition-all duration-200
                hover:from-blue-700 hover:to-blue-800
                active:scale-[0.98]
                focus-visible:ring-4 focus-visible:ring-blue-200
                sm:h-13
              "
            >
              Verify Code
              <ArrowRight size={19} />
            </button>

            {/* Back Link */}
            <Link
              to="/forgot-password"
              className="
                flex min-h-11 items-center justify-center
                gap-2 rounded-xl text-sm font-semibold
                text-blue-600 transition-all
                hover:bg-blue-50 hover:text-blue-800
                active:scale-[0.98]
                focus-visible:ring-2 focus-visible:ring-blue-500
                dark:text-blue-400
                dark:hover:bg-blue-500/10
              "
            >
              <ArrowLeft size={17} />
              Back to Forgot Password
            </Link>
          </form>

          {/* Card Footer */}
          <footer
            className="
              mt-5 flex items-center justify-center
              gap-2 border-t border-slate-200 pt-5
              text-center text-xs text-slate-500
              dark:border-slate-700 dark:text-slate-400
            "
          >
            <LockKeyhole
              size={16}
              className="shrink-0 text-blue-600 dark:text-blue-400"
            />
            Secure staff account recovery
          </footer>
        </section>

        {/* Copyright */}
        <footer
          className="
            mt-6 text-center text-xs leading-relaxed
            text-slate-500 dark:text-slate-400
          "
        >
          © {new Date().getFullYear()} PTC Accessories
          <span className="block mt-1">POS Management System</span>
        </footer>
      </div>
    </main>
  );
}

export default VerifyOTP;
