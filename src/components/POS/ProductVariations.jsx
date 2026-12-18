export default function ProductVariations({ variations, selected, onSelect }) {
  return (
    <div className="space-y-5">
      {Object.entries(variations).map(([name, options]) => (
        <div key={name}>
          <div className="mb-2.5 flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700">{name}</label>
            <span className="text-xs text-slate-500">{selected[name]?.label}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => onSelect(name, option)}
                className={`flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition ${selected[name]?.value === option.value ? "border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`}
              >
                {option.color && (
                  <i
                    className="h-4 w-4 rounded-full border border-slate-300"
                    style={{ backgroundColor: option.color }}
                  />
                )}
                {option.label}
                {option.price > 0 && (
                  <small className="text-[9px] text-slate-400">+${option.price}</small>
                )}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
