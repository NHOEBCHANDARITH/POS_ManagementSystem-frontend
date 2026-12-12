import { LoaderCircle } from "lucide-react";

export default function Button({
  children,
  icon,
  isLoading = false,
  disabled,
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      {...props}
      disabled={disabled || isLoading}
      className="
    flex w-full items-center justify-center gap-3
    h-12 sm:h-14 xl:h-[60px]
    rounded-xl
    bg-[#2563EB]
    text-base xl:text-lg
    font-semibold text-white
    shadow-sm
    transition-all duration-200
    enabled:hover:bg-[#1D4ED8]
    enabled:active:scale-[0.98]
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-blue-600
    disabled:cursor-not-allowed
    disabled:opacity-60
  "
    >
      {isLoading ? (
        <LoaderCircle size={23} className="animate-spin" aria-hidden="true" />
      ) : (
        icon
      )}
      {isLoading ? "Signing in..." : children}
    </button>
  );
}
