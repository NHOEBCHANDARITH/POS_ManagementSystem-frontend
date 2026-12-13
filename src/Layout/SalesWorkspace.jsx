import { useMemo, useState } from "react";
import FeatureNavigation from "../components/FeatureNavigation.jsx";
import POSCheckout from "../pages/POSCheckout.jsx";
import ShoppingCart from "../pages/ShoppingCart.jsx";
import DiscountTax from "../pages/DiscountTax.jsx";
import PaymentReceipt from "../pages/PaymentReceipt.jsx";
import SalesHistory from "../pages/SalesHistory.jsx";
import SalesReport from "../pages/SalesReport.jsx";
import ProductDetailsPage from "../pages/ProductDetailsPage.jsx";
import { initialTransactions, products } from "../data/sampleData.js";

export default function SalesWorkspace({ page }) {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [cart, setCart] = useState([
    { ...products[0], cartKey: "1-default", qty: 1 },
    { ...products[3], cartKey: "4-default", qty: 1 },
  ]);
  const [adjustments, setAdjustments] = useState({
    type: "percentage",
    value: 5,
    code: "TECH5",
    taxRate: 8,
  });
  const [receipt, setReceipt] = useState(null);

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount =
      adjustments.type === "percentage"
        ? (subtotal * Number(adjustments.value || 0)) / 100
        : Number(adjustments.value || 0);
    const taxableBase = cart
      .filter((item) => item.taxable)
      .reduce((sum, item) => sum + item.price * item.qty, 0);
    const taxable = Math.max(0, taxableBase - discount);
    const tax = (taxable * Number(adjustments.taxRate || 0)) / 100;
    return { subtotal, discount, taxable, tax, total: subtotal - discount + tax };
  }, [cart, adjustments]);

  function addToCart(product, quantity = 1, selected = null) {
    const cartKey = selected
      ? `${product.id}-${Object.values(selected).map((option) => option.value).join("-")}`
      : `${product.id}-default`;
    const priceModifier = selected
      ? Object.values(selected).reduce((sum, option) => sum + (option.price || 0), 0)
      : 0;
    const configured = {
      ...product,
      price: product.price + priceModifier,
      sku: selected
        ? `${product.sku.split("-").slice(0, 2).join("-")}-${Object.values(selected).map((option) => option.value).join("-")}`
        : product.sku,
      cartKey,
      selected,
      qty: quantity,
    };
    setCart((current) =>
      current.some((item) => item.cartKey === cartKey)
        ? current.map((item) =>
            item.cartKey === cartKey ? { ...item, qty: item.qty + quantity } : item
          )
        : [...current, configured]
    );
  }

  function updateQuantity(cartKey, amount) {
    setCart((current) =>
      current.map((item) =>
        item.cartKey === cartKey ? { ...item, qty: Math.max(1, item.qty + amount) } : item
      )
    );
  }

  function removeItem(cartKey) {
    setCart((current) => current.filter((item) => item.cartKey !== cartKey));
  }

  function completeSale(payment, reference) {
    const transaction = {
      id: `INV-2025-${1049 + transactions.length}`,
      date: new Date().toISOString(),
      customer: "Jordan Davis",
      cashier: "Admin User",
      items: cart.reduce((sum, item) => sum + item.qty, 0),
      payment,
      ...totals,
      total: totals.total,
      status: "Completed",
      category: cart[0]?.category || "Accessories",
      reference,
      products: cart.map(({ name, qty }) => ({ name, qty })),
    };
    setTransactions((current) => [transaction, ...current]);
    setReceipt(transaction);
    return transaction;
  }

  function refundTransaction(id) {
    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === id
          ? { ...transaction, status: "Refunded", adjustment: -transaction.total }
          : transaction
      )
    );
  }

  const shared = {
    cart,
    totals,
    addToCart,
    updateQuantity,
    removeItem,
    adjustments,
    setAdjustments,
  };

  const renderPage = () => {
    switch (page) {
      case "checkout":
        return <POSCheckout {...shared} />;
      case "product-details":
        return <ProductDetailsPage addToCart={addToCart} />;
      case "cart":
        return <ShoppingCart {...shared} />;
      case "discount-tax":
        return <DiscountTax {...shared} />;
      case "payment":
        return (
          <PaymentReceipt
            {...shared}
            receipt={receipt}
            completeSale={completeSale}
            newSale={() => {
              setCart([]);
              setReceipt(null);
            }}
          />
        );
      case "history":
        return <SalesHistory transactions={transactions} onRefund={refundTransaction} />;
      case "report":
        return <SalesReport transactions={transactions} />;
      default:
        return <POSCheckout {...shared} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-600">
              Sales workspace
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950">
              POS Sales Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Process sales, manage transactions, and monitor performance.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-500 shadow-sm">
            Register 02 · <span className="text-emerald-600">Online</span>
          </div>
        </header>
        <FeatureNavigation cartCount={cart.reduce((sum, item) => sum + item.qty, 0)} />
        {renderPage()}
      </main>
    </div>
  );
}
