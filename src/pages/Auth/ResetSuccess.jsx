import { Link } from "react-router-dom";
import { ArrowRight, CircleCheck } from "lucide-react";

export default function ResetSuccess() {
  return (
    <main
      className="
        grid min-h-dvh w-full place-items-center
        bg-linear-to-br from-[#f5f8ff] via-[#edf3fc] to-[#dce9fb]
        px-4 py-6 font-sans sm:px-6 sm:py-8
        dark:from-slate-950 dark:via-slate-900 dark:to-slate-800
      "
    >
      {/* Success Card */}
      <section
        aria-labelledby="success-title"
        className="
          w-full max-w-150 rounded-3xl
          border border-slate-200 bg-white
          px-6 py-9 text-center
          shadow-[0_20px_60px_rgba(30,64,175,0.10)]
          sm:px-10 sm:py-12 lg:px-12
          dark:border-slate-700 dark:bg-slate-800
          motion-safe:animate-[resetCardIn_450ms_ease-out_both]
        "
      >
        {/* Success Icon */}
        <div
          className="
            mx-auto mb-6 grid size-20 place-items-center
            rounded-2xl border border-emerald-100
            bg-emerald-50 text-emerald-600
            sm:size-24 sm:rounded-3xl
            dark:border-emerald-500/20
            dark:bg-emerald-500/10 dark:text-emerald-400
            motion-safe:animate-[resetIconIn_500ms_ease-out_100ms_both]
          "
        >
          <CircleCheck
            className="size-11 sm:size-14"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        {/* Heading */}
        <h1
          id="success-title"
          className="
            text-2xl font-bold tracking-tight
            text-[#081a42] sm:text-3xl
            dark:text-white
            motion-safe:animate-[resetFadeIn_400ms_ease-out_150ms_both]
          "
        >
          Password reset successful
        </h1>

        {/* Description */}
        <p
          className="
            mx-auto mt-4 text-sm leading-relaxed
            text-slate-600 sm:text-base lg:text-lg
            dark:text-slate-300
            motion-safe:animate-[resetFadeIn_400ms_ease-out_200ms_both]
          "
        >
          <span className="block">Your password has been updated.</span>

          <span className="block">
            Sign in with your new password to continue.
          </span>
        </p>

        {/* Return to Login Button */}
        <Link
          to="/login"
          replace
          className="
            group mt-8 flex min-h-13 w-full
            items-center justify-center gap-3
            rounded-xl bg-[#2563EB] px-4 py-3
            text-base font-semibold text-white
            shadow-sm shadow-blue-600/20
            motion-safe:transition-all duration-200
            hover:bg-[#1D4ED8] hover:shadow-md
            motion-safe:active:scale-[0.98]
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-blue-500
            sm:min-h-15 sm:text-lg
            motion-safe:animate-[resetFadeIn_400ms_ease-out_250ms_both]
          "
        >
          Return to Login
          <ArrowRight
            size={21}
            aria-hidden="true"
            className="
              shrink-0
              motion-safe:transition-transform
              motion-safe:group-hover:translate-x-1
            "
          />
        </Link>
      </section>

      {/* Custom Animation */}
      <style>{`
        @keyframes resetCardIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.985);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes resetIconIn {
          from {
            opacity: 0;
            transform: scale(0.86);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes resetFadeIn {
          from {
            opacity: 0;
            transform: translateY(7px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
