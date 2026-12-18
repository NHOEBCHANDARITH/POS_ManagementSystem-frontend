export default function OrderSummary({ subtotal, discount, taxable, tax, total, compact = false }) {
  return (
    <div className={`${compact ? "mt-4" : "mt-6"} space-y-3 text-sm`}>
      <div className="flex justify-between text-slate-500">
        <span>Subtotal</span>
        <strong className="text-slate-700">${subtotal.toFixed(2)}</strong>
      </div>
      <div className="flex justify-between text-slate-500">
        <span>Discount</span>
        <strong className="text-emerald-600">−${discount.toFixed(2)}</strong>
      </div>
      {taxable !== undefined && (
        <div className="flex justify-between text-slate-500">
          <span>Taxable amount</span>
          <strong className="text-slate-700">${taxable.toFixed(2)}</strong>
        </div>
      )}
      <div className="flex justify-between text-slate-500">
        <span>Tax</span>
        <strong className="text-slate-700">${tax.toFixed(2)}</strong>
      </div>
      <div className="flex items-end justify-between border-t border-slate-200 pt-4 font-bold text-slate-950">
        <span>Grand total</span>
        <strong className="text-xl">${total.toFixed(2)}</strong>
      </div>
    </div>
  );
}
