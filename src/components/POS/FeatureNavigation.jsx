import {
  BarChart3,
  CreditCard,
  Percent,
  ReceiptText,
  ShoppingBasket,
  ShoppingCart,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/checkout", label: "POS Checkout", icon: ShoppingCart, end: true },
  { to: "/cart", label: "Shopping Cart", icon: ShoppingBasket },
  { to: "/discount-tax", label: "Discount & Tax", icon: Percent },
  { to: "/payment", label: "Payment & Receipt", icon: CreditCard },
  { to: "/sales", label: "Sales History", icon: ReceiptText },
  { to: "/reports", label: "Sales Report", icon: BarChart3 },
];

export default function FeatureNavigation({ cartCount }) {
  return (
    <nav className="mb-6 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
      <div className="grid min-w-[780px] grid-cols-6 gap-1">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex h-14 items-center justify-center gap-2 rounded-lg px-3 text-xs font-bold transition ${isActive ? "bg-blue-600 text-white shadow-md shadow-blue-200" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
            {to === "/cart" && cartCount > 0 && (
              <b className="absolute right-2 top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-slate-900 px-1 text-[9px] text-white">
                {cartCount}
              </b>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
