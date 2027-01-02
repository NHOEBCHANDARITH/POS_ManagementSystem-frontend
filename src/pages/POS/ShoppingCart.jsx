import { ArrowLeft, ArrowRight, ShoppingCart as CartIcon, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import CartItem from "../../components/POS/CartItem.jsx";
import OrderSummary from "../../components/POS/OrderSummary.jsx";

export default function ShoppingCart({ cart, totals, updateQuantity, removeItem }) {
  return (
    <section>
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-950">Shopping cart</h2>
        <p className="mt-1 text-xs text-slate-500">
          Review selected products and quantities before applying discounts.
        </p>
      </div>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Cart items ({cart.length})</h3>
            <Link to="/" className="inline-flex items-center gap-1 text-xs font-bold text-blue-600">
              <ArrowLeft size={14} /> Continue shopping
            </Link>
          </div>
          {cart.length ? (
            cart.map((item) => (
              <CartItem
                key={item.cartKey}
                item={item}
                onQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))
          ) : (
            <div className="grid min-h-72 place-items-center text-center">
              <div>
                <CartIcon className="mx-auto text-slate-300" size={34} />
                <strong className="mt-3 block text-slate-700">Your cart is empty</strong>
                <Link to="/" className="mt-2 inline-block text-xs font-bold text-blue-600">
                  Browse products
                </Link>
              </div>
            </div>
          )}
        </div>
        <aside className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Customer</h3>
              <button className="text-xs font-bold text-blue-600">Change</button>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-lg bg-slate-50 p-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-100 text-blue-700">
                <UserRound size={18} />
              </span>
              <div>
                <strong className="text-sm text-slate-800">Jordan Davis</strong>
                <p className="text-[10px] text-slate-400">jordan.davis@email.com</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-slate-900">Order summary</h3>
            <OrderSummary {...totals} discount={0} tax={0} total={totals.subtotal} />
            <Link
              to="/discount-tax"
              className={`mt-5 flex h-11 items-center justify-center gap-2 rounded-lg text-xs font-bold ${cart.length ? "bg-blue-600 text-white hover:bg-blue-700" : "pointer-events-none bg-slate-200 text-slate-400"}`}
            >
              Discount & tax <ArrowRight size={16} />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
