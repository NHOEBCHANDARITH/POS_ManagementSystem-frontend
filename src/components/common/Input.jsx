export default function Input({
  label,
  icon,
  rightElement,
  error,
  id,
  className = "",
  ...props
}) {
  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="
        mb-2 block
        text-sm font-semibold text-slate-800
        sm:text-base
        xl:text-[17px]
      "
      >
        {label}
      </label>
      <div
        className={`flex h-13 items-center gap-3 rounded-[10px] border bg-slate-50/60 px-4 transition focus-within:ring-2 ${error ? "border-red-500 focus-within:ring-red-100" : "border-slate-300 focus-within:border-blue-600 focus-within:ring-blue-100"}`}
      >
        <span aria-hidden="true" className="shrink-0 text-slate-500">
          {icon}
        </span>
        <input
          id={id}
          {...props}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-slate-400 ${className}`}
        />
        {rightElement}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
