import { useCallback, useMemo, useState } from "react";
import { initialTransactions } from "../data/sampleData";

const initialAdjustments = {
  type: "percentage",
  value: 0,
  code: "",
  taxRate: 0,
};

const roundMoney = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

export default function usePOS() {
  const [cart, setCart] = useState([]);
  const [adjustments, setAdjustments] = useState(initialAdjustments);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [receipt, setReceipt] = useState(null);

  // Add product to cart
  const addToCart = useCallback((product, quantity = 1, selected = {}) => {
    const selections = Object.fromEntries(
      Object.entries(product.variations ?? {})
        .filter(([, options]) => options.length > 0)
        .map(([name, options]) => [name, selected[name] ?? options[0]]),
    );

    const variationPrice = Object.values(selections).reduce(
      (sum, option) => sum + Number(option.price || 0),
      0,
    );

    const price = Number(product.price) + variationPrice;

    const cartKey = [
      product.id,
      ...Object.entries(selections).map(
        ([name, option]) => `${name}:${option.value}`,
      ),
    ].join("-");

    setCart((current) => {
      const totalQuantity = current
        .filter((item) => item.id === product.id)
        .reduce((sum, item) => sum + item.qty, 0);

      const requested = Math.max(1, Math.floor(Number(quantity) || 1));

      const allowed = Math.min(
        requested,
        Math.max(0, product.stock - totalQuantity),
      );

      if (allowed <= 0) return current;

      const existing = current.find((item) => item.cartKey === cartKey);

      if (existing) {
        return current.map((item) =>
          item.cartKey === cartKey
            ? { ...item, qty: item.qty + allowed }
            : item,
        );
      }

      return [
        ...current,
        {
          ...product,
          cartKey,
          price,
          qty: allowed,
          selected: selections,
        },
      ];
    });

    setReceipt(null);
  }, []);

  // Update quantity
  const updateQuantity = useCallback((cartKey, change) => {
    setCart((current) =>
      current.map((item) => {
        if (item.cartKey !== cartKey) return item;

        const otherQuantity = current
          .filter((other) => other.id === item.id && other.cartKey !== cartKey)
          .reduce((sum, other) => sum + other.qty, 0);

        return {
          ...item,
          qty: Math.max(
            1,
            Math.min(item.stock - otherQuantity, item.qty + change),
          ),
        };
      }),
    );
  }, []);

  // Remove product from cart
  const removeItem = useCallback((cartKey) => {
    setCart((current) => current.filter((item) => item.cartKey !== cartKey));
  }, []);

  // Calculate order totals
  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const discountValue = Math.max(0, Number(adjustments.value) || 0);

    const rawDiscount =
      adjustments.type === "percentage"
        ? (subtotal * discountValue) / 100
        : discountValue;

    const discount = roundMoney(Math.min(subtotal, rawDiscount));

    const taxableSubtotal = cart
      .filter((item) => item.taxable)
      .reduce((sum, item) => sum + item.price * item.qty, 0);

    const taxable = subtotal
      ? roundMoney(taxableSubtotal * (1 - discount / subtotal))
      : 0;

    const taxRate = Math.max(
      0,
      Math.min(100, Number(adjustments.taxRate) || 0),
    );

    const tax = roundMoney((taxable * taxRate) / 100);

    const total = roundMoney(subtotal - discount + tax);

    return {
      subtotal: roundMoney(subtotal),
      discount,
      taxable,
      tax,
      total,
    };
  }, [cart, adjustments]);

  // Complete sale (local demo)
  const completeSale = useCallback((payment, reference = null, received = 0) => {
    if (!cart.length || receipt) return;

    if (payment === "Cash" && Number(received) < totals.total) {
      return;
    }

    if (payment !== "Cash" && !reference?.trim()) {
      return;
    }

    const transaction = {
      id: `INV-${Date.now()}`,
      date: new Date().toISOString(),
      customer: "Walk-in Customer",
      cashier: "Cashier",
      payment,
      reference,
      items: cart.reduce((sum, item) => sum + item.qty, 0),
      products: cart.map((item) => ({ ...item })),
      category: cart[0]?.category,
      status: "Completed",

      received: payment === "Cash" ? Number(received) : totals.total,

      change:
        payment === "Cash" ? roundMoney(Number(received) - totals.total) : 0,

      ...totals,
    };

    setTransactions((current) => [transaction, ...current]);

    setReceipt(transaction);
    setCart([]);
    setAdjustments(initialAdjustments);
  }, [cart, receipt, totals]);

  // Start a new sale
  const newSale = useCallback(() => {
    setCart([]);
    setReceipt(null);
    setAdjustments(initialAdjustments);
  }, []);

  // Update local transaction status
  const onRefund = useCallback((id) => {
    setTransactions((current) =>
      current.map((item) =>
        item.id === id && item.status === "Completed"
          ? { ...item, status: "Refunded" }
          : item,
      ),
    );
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return {
    cart,
    cartCount,
    totals,
    adjustments,
    setAdjustments,
    transactions,
    receipt,
    addToCart,
    updateQuantity,
    removeItem,
    completeSale,
    newSale,
    onRefund,
  };
}
