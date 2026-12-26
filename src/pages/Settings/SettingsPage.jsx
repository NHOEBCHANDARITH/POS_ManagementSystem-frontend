import { useState, useEffect } from "react";
import {
  Store,
  Wallet,
  ReceiptText,
  Check,
  Banknote,
  QrCode,
  CreditCard,
  Smartphone,
  RotateCcw,
  Printer,
  ScanBarcode,
  Eye,
} from "lucide-react";

// Import this helper in checkout or printing code to read saved preferences.
const KEY = "ptc-pos.settings.v1";
const methods = [
  ["cash", "Cash", Banknote],
  ["khqr", "KHQR", QrCode],
  ["card", "Card", CreditCard],
  ["wallet", "E-wallet", Smartphone],
];
const defaults = {
  name: "PTC Computer Store",
  address: "Phnom Penh, Cambodia",
  phone: "",
  email: "",
  currency: "USD",
  rate: "4100",
  tax: "0",
  cash: true,
  khqr: true,
  card: false,
  wallet: false,
  paper: "80",
  contact: true,
  showSku: true,
  dual: true,
  footer: "Thank you for shopping with us!",
};
const tabs = [
  ["Store profile", Store],
  ["Payments & tax", Wallet],
  ["Receipt", ReceiptText],
];
const panel =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800";
const field =
  "mt-2 block min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-900";
const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold disabled:opacity-50";

export function readSettings() {
  const raw = localStorage.getItem(KEY);
  if (raw === null) return { ...defaults };
  const data = JSON.parse(raw);
  if (
    !data ||
    Object.keys(defaults).some((k) => typeof defaults[k] !== typeof data[k])
  )
    throw Error("Invalid settings");
  return { ...defaults, ...data };
}
function initial() {
  try {
    return { saved: readSettings(), error: false };
  } catch {
    return { saved: defaults, error: true };
  }
}
function Toggle({ label, value, change, icon: Icon }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      onClick={() => change(!value)}
      className="flex min-h-14 w-full items-center gap-3 py-3 text-left text-sm font-medium"
    >
      {Icon && <Icon size={19} className="text-slate-500" />}
      {label}
      <span
        className={
          "ml-auto flex h-6 w-11 shrink-0 items-center rounded-full px-1 " +
          (value ? "bg-blue-600" : "bg-slate-300 dark:bg-slate-600")
        }
      >
        <span
          className={
            "size-4 rounded-full bg-white shadow transition-transform " +
            (value ? "translate-x-5" : "")
          }
        />
      </span>
    </button>
  );
}
function Receipt({ data: d }) {
  const rate = Number(d.rate);
  const valid = Number.isInteger(rate) && rate >= 1 && rate <= 1000000;
  const khr = (n) =>
    valid ? Math.round(n * rate).toLocaleString("en-US") + " ៛" : "—";
  const usd = (n) => "$" + n.toFixed(2);
  const money = d.currency === "USD" ? usd : khr;
  const tax = Number(d.tax);
  const fee =
    Number.isFinite(tax) && tax >= 0 && tax <= 100
      ? Math.round((3500 * tax) / 100) / 100
      : 0;
  const total = 35 + fee;
  const line = "flex justify-between gap-2";
  return (
    <aside className={panel + " self-start overflow-hidden"}>
      <div className="flex items-center gap-2 px-5 py-4">
        <Eye size={18} className="text-blue-600" />
        <h2 className="font-semibold">Receipt preview</h2>
        <span className="ml-auto rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
          {d.paper} mm
        </span>
      </div>
      <div className="border-t border-slate-200 bg-slate-100 px-4 py-6 dark:border-slate-700 dark:bg-slate-900/60">
        <div
          className={
            "relative mx-auto bg-white p-5 font-mono text-xs leading-5 text-slate-800 shadow-md [overflow-wrap:anywhere] " +
            (d.paper === "58" ? "max-w-60" : "max-w-80")
          }
        >
          <div className="text-center">
            <Store size={24} className="mx-auto mb-2" />
            <strong className="block text-base">
              {d.name || "Store name"}
            </strong>
            {d.contact && (
              <>
                {[d.address, d.phone, d.email].filter(Boolean).map((s, i) => (
                  <div key={i}>{s}</div>
                ))}
              </>
            )}
          </div>
          <div className="my-3 space-y-2 border-y border-dashed border-slate-400 py-3">
            {[
              ["Wireless Mouse", "EL-001", 25],
              ["Mouse Pad", "MP-001", 10],
            ].map(([name, sku, n]) => (
              <div key={sku}>
                <div className={line}>
                  <span>1 × {name}</span>
                  <span className="shrink-0">{money(n)}</span>
                </div>
                {d.showSku && (
                  <div className="text-[11px] text-slate-500">{sku}</div>
                )}
              </div>
            ))}
          </div>
          <div className={line}>
            <span>Subtotal</span>
            {money(35)}
          </div>
          <div className={line}>
            <span>Tax ({d.tax || 0}%)</span>
            {money(fee)}
          </div>
          <div className={line + " mt-2 text-base font-bold"}>
            <span>Total</span>
            {money(total)}
          </div>
          {d.dual && (
            <div className="text-right">
              {d.currency === "USD" ? khr(total) : usd(total)}
            </div>
          )}
          <div className="mt-4 border-t border-dashed border-slate-400 pt-3 text-center whitespace-pre-line">
            {d.footer}
          </div>
          <div
            className="absolute inset-x-0 -bottom-2 h-2"
            style={{
              background:
                "linear-gradient(135deg,white 50%,transparent 51%) 0 0 / 12px 12px repeat-x,linear-gradient(225deg,white 50%,transparent 51%) 0 0 / 12px 12px repeat-x",
            }}
          />
        </div>
        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
          Sample sale · Updates as you type
        </p>
      </div>
    </aside>
  );
}
export default function SettingsPage() {
  const [state, setState] = useState(initial);
  const [draft, setDraft] = useState(state.saved);
  const [tab, setTab] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const dirty = JSON.stringify(draft) !== JSON.stringify(state.saved);
  useEffect(() => {
    if (!dirty) return;
    function warn(e) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function update(key, value) {
    setDraft((old) => ({ ...old, [key]: value }));
    setError("");
    setMessage("");
  }
  function input(key, label, type = "text", props = {}) {
    return (
      <label className="block min-w-0 text-sm font-medium">
        {label}
        <input
          className={field}
          type={type}
          maxLength={100}
          value={draft[key]}
          onChange={(e) => update(key, e.target.value)}
          {...props}
        />
      </label>
    );
  }
  function toggle(key, label, Icon) {
    return (
      <Toggle
        key={key}
        label={label}
        icon={Icon}
        value={draft[key]}
        change={(v) => update(key, v)}
      />
    );
  }
  function save(e) {
    e.preventDefault();
    if (!draft.name.trim()) {
      setTab(0);
      return setError("Enter a store name.");
    }
    if (!methods.some(([k]) => draft[k])) {
      setTab(1);
      return setError("Enable at least one payment method.");
    }
    const next = Object.fromEntries(
      Object.entries(draft).map(([k, v]) => [
        k,
        typeof v === "string" ? v.trim() : v,
      ]),
    );
    try {
      if (JSON.stringify(readSettings()) !== JSON.stringify(state.saved))
        return setError(
          "Settings changed in another tab. Reload to see the latest version.",
        );
      localStorage.setItem(KEY, JSON.stringify(next));
      setState({ saved: next, error: false });
      setDraft(next);
      setError("");
      setMessage("Settings saved on this browser.");
      window.dispatchEvent(new Event("pos-settings-change"));
    } catch {
      setError("Could not save settings. Check browser storage.");
    }
  }
  return (
    <form
      onSubmit={save}
      onInvalidCapture={(e) => {
        e.preventDefault();
        const first = e.currentTarget.querySelector(":invalid");
        if (first === e.target) {
          setTab(Number(first.closest("[data-tab]").dataset.tab));
          setError(first.validationMessage);
          requestAnimationFrame(() => first.focus());
        }
      }}
      className="min-w-0 space-y-5 text-slate-900 dark:text-slate-100 [&_button:enabled]:cursor-pointer"
    >
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage store details, payments and receipts on this device.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {dirty && (
            <button
              type="button"
              className={btn + " border border-slate-300 dark:border-slate-600"}
              onClick={() => {
                setDraft(state.saved);
                setError("");
                setMessage("");
              }}
            >
              <RotateCcw size={16} />
              Discard
            </button>
          )}
          <button
            type="submit"
            disabled={state.error}
            className={
              btn + " bg-blue-600 text-white shadow-sm hover:bg-blue-700"
            }
          >
            <Check size={18} />
            Save changes
          </button>
        </div>
      </header>
      {(state.error || error) && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {state.error
            ? "Unable to read settings. Saving is disabled to protect existing data."
            : error}
        </p>
      )}
      {message && (
        <p
          role="status"
          className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800"
        >
          {message}
        </p>
      )}
      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className={panel + " min-w-0 self-start"}>
          <div className="grid grid-cols-3 border-b border-slate-200 dark:border-slate-700">
            {tabs.map(([title, Icon], i) => (
              <button
                type="button"
                key={title}
                aria-pressed={tab === i}
                onClick={() => setTab(i)}
                className={
                  "flex flex-col items-center justify-center gap-2 border-b-2 px-1 py-4 text-xs font-semibold sm:flex-row sm:text-sm " +
                  (tab === i
                    ? "border-blue-600 text-blue-600 dark:text-blue-400"
                    : "border-transparent text-slate-500 hover:text-blue-600 dark:text-slate-400")
                }
              >
                <Icon size={18} />
                {title}
              </button>
            ))}
          </div>
          <div className="p-5 sm:p-6">
            <section data-tab="0" hidden={tab !== 0} className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-blue-100 text-blue-600">
                  <Store />
                </span>
                <div>
                  <h2 className="text-lg font-bold">Store information</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    These details appear at the top of the receipt.
                  </p>
                </div>
              </div>
              {input("name", "Store name *", "text", {
                required: true,
                maxLength: 65,
              })}
              <div className="grid gap-4 sm:grid-cols-2">
                {input("phone", "Phone number", "tel", {
                  placeholder: "+855 12 345 678",
                })}
                {input("email", "Email address", "email", {
                  placeholder: "store@example.com",
                })}
              </div>
              {input("address", "Store address")}
              <div className="border-t border-slate-200 pt-5 dark:border-slate-700">
                <h2 className="mb-4 text-lg font-bold">Currency</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium">
                    Primary currency
                    <select
                      className={field}
                      value={draft.currency}
                      onChange={(e) => update("currency", e.target.value)}
                    >
                      <option value="USD">USD — US Dollar ($)</option>
                      <option value="KHR">KHR — Khmer Riel (៛)</option>
                    </select>
                  </label>
                  {input("rate", "Exchange rate (KHR per 1 USD)", "number", {
                    required: true,
                    min: 1,
                    max: 1000000,
                    step: 1,
                  })}
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Enter your shop’s rate manually. The default is a sample.
                </p>
              </div>
            </section>
            <section data-tab="1" hidden={tab !== 1}>
              <h2 className="text-lg font-bold">Payment methods</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Choose accepted methods. Payment processing requires a separate
                integration.
              </p>
              <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-700">
                {methods.map(([key, label, Icon]) => toggle(key, label, Icon))}
              </div>
              <div className="mt-4 border-t border-slate-200 pt-5 dark:border-slate-700">
                {input("tax", "Tax added to subtotal (%)", "number", {
                  required: true,
                  min: 0,
                  max: 100,
                  step: "0.01",
                })}
              </div>
            </section>
            <section data-tab="2" hidden={tab !== 2}>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
                <Printer size={20} />
                Receipt layout
              </h2>
              <label className="text-sm font-medium">
                Paper width
                <select
                  className={field}
                  value={draft.paper}
                  onChange={(e) => update("paper", e.target.value)}
                >
                  <option value="80">80 mm</option>
                  <option value="58">58 mm</option>
                </select>
              </label>
              <div className="my-4 divide-y divide-slate-100 dark:divide-slate-700">
                {toggle("contact", "Show contact details", Store)}
                {toggle("showSku", "Show product SKU", ScanBarcode)}
                {toggle("dual", "Show total in USD and KHR", Wallet)}
              </div>
              <label className="text-sm font-medium">
                Footer message
                <textarea
                  rows={3}
                  maxLength={140}
                  className={field}
                  value={draft.footer}
                  onChange={(e) => update("footer", e.target.value)}
                />
              </label>
            </section>
          </div>
        </div>
        <Receipt data={draft} />
      </div>
    </form>
  );
}
