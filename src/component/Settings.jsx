
import React, { useState } from "react";
import {
  Store,
  User,
  Lock,
  Coins,
  Receipt,
  Camera,
  Eye,
  EyeOff,
  Settings as SettingsIcon,
  Bell,
  ShieldCheck,
} from "lucide-react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("shop");
  const [showPassword, setShowPassword] = useState(false);

  const tabs = [
    { id: "shop", name: "Shop Information", icon: Store },
    { id: "profile", name: "User Profile Settings", icon: User },
    { id: "password", name: "Change Password", icon: Lock },
    { id: "currency", name: "Currency Settings", icon: Coins },
    { id: "receipt", name: "Receipt Settings", icon: Receipt },
  ];

  const inputStyle =
    "w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-50";

  const labelStyle = "block text-sm font-medium text-slate-700 mb-2";

  const [shop, setShop] = useState({
    name: "My POS Shop",
    email: "shop@gmail.com",
    phone: "012 345 678",
    address: "Phnom Penh, Cambodia",
  });

  const [profile, setProfile] = useState({
    name: "Admin User",
    username: "admin",
    email: "admin@gmail.com",
  });

  const [currency, setCurrency] = useState("USD");

  const [receipt, setReceipt] = useState({
    title: "MY POS SHOP",
    footer: "Thank you for shopping!",
    logo: true,
    phone: true,
    address: true,
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const update = (setter, key, value) =>
    setter(old => ({ ...old, [key]: value }));

  const renderInput = (label, value, onChange, placeholder = "") => (
    <div>
      <label className={labelStyle}>{label}</label>
      <input
        className={inputStyle}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-7">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Settings
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your store, account and system preferences.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <ShieldCheck size={18} className="text-blue-600" />
          System Preferences
        </div>
      </div>

      {/* Settings Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Left Navigation */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 h-fit">

          <p className="text-xs font-bold text-slate-400 uppercase mb-4 px-2">
            Settings Menu
          </p>

          <div className="space-y-1">
            {tabs.map(tab => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-left transition ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-600 font-semibold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={19} />
                  {tab.name}
                </button>
              );
            })}
          </div>

          <div className="border-t mt-5 pt-5">
            <div className="flex items-center gap-3 px-2">
              <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
                <Bell size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Notifications
                </p>
                <p className="text-xs text-slate-400">
                  System preferences
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Content */}
        <div className="lg:col-span-3 space-y-5">

          {/* SHOP INFORMATION */}
          {activeTab === "shop" && (
            <div className="bg-white border border-slate-200 rounded-xl">

              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold text-lg text-slate-800">
                  Shop Information
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Manage your store's basic information.
                </p>
              </div>

              <div className="p-6 space-y-5">

                <div className="flex items-center gap-5">
                  <div className="w-24 h-24 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                    <Store size={38} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-700">Shop Logo</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Your store branding
                    </p>
                    <button className="mt-3 flex gap-2 items-center text-sm text-blue-600">
                      <Camera size={16} /> Upload Logo
                    </button>
                  </div>
                </div>

                {renderInput("Shop Name", shop.name,
                  e => update(setShop, "name", e.target.value))}

                <div className="grid md:grid-cols-2 gap-5">
                  {renderInput("Email Address", shop.email,
                    e => update(setShop, "email", e.target.value))}
                  {renderInput("Phone Number", shop.phone,
                    e => update(setShop, "phone", e.target.value))}
                </div>

                <div>
                  <label className={labelStyle}>Shop Address</label>
                  <textarea
                    rows="3"
                    className={inputStyle}
                    value={shop.address}
                    onChange={e => update(setShop, "address", e.target.value)}
                  />
                </div>

              </div>
            </div>
          )}

          {/* USER PROFILE */}
          {activeTab === "profile" && (
            <div className="bg-white border border-slate-200 rounded-xl">

              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold text-lg text-slate-800">
                  User Profile Settings
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Manage your personal account information.
                </p>
              </div>

              <div className="p-6 space-y-5">

                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold">{profile.name}</p>
                    <p className="text-sm text-slate-400">Administrator</p>
                    <button className="text-sm text-blue-600 mt-1">
                      Change Photo
                    </button>
                  </div>
                </div>

                {renderInput("Full Name", profile.name,
                  e => update(setProfile, "name", e.target.value))}

                {renderInput("Username", profile.username,
                  e => update(setProfile, "username", e.target.value))}

                {renderInput("Email Address", profile.email,
                  e => update(setProfile, "email", e.target.value))}

              </div>
            </div>
          )}

          {/* CHANGE PASSWORD */}
          {activeTab === "password" && (
            <div className="bg-white border border-slate-200 rounded-xl">

              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold text-lg text-slate-800">
                  Change Password
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Update your account security.
                </p>
              </div>

              <div className="p-6 space-y-5">

                {[
                  ["current", "Current Password"],
                  ["new", "New Password"],
                  ["confirm", "Confirm New Password"],
                ].map(([key, label]) => (
                  <div key={key}>
                    <label className={labelStyle}>{label}</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password[key]}
                        onChange={e =>
                          update(setPassword, key, e.target.value)
                        }
                        placeholder={`Enter ${label.toLowerCase()}`}
                        className={inputStyle + " pr-12"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-3 text-slate-400"
                      >
                        {showPassword
                          ? <EyeOff size={18} />
                          : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                ))}

                <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-700">
                  <Lock size={17} className="inline mr-2" />
                  Keep your password private and use a strong password.
                </div>

              </div>
            </div>
          )}

          {/* CURRENCY SETTINGS */}
          {activeTab === "currency" && (
            <div className="bg-white border border-slate-200 rounded-xl">

              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold text-lg text-slate-800">
                  Currency Settings
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Configure the currency used in your POS system.
                </p>
              </div>

              <div className="p-6 space-y-5">

                <div>
                  <label className={labelStyle}>Select Currency</label>
                  <select
                    className={inputStyle}
                    value={currency}
                    onChange={e => setCurrency(e.target.value)}
                  >
                    <option value="USD">USD - US Dollar ($)</option>
                    <option value="KHR">KHR - Cambodian Riel (៛)</option>
                    <option value="THB">THB - Thai Baht (฿)</option>
                    <option value="EUR">EUR - Euro (€)</option>
                  </select>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <p className="text-sm text-blue-600 font-medium">
                    Currency Preview
                  </p>
                  <h2 className="text-3xl font-bold text-slate-800 mt-3">
                    {currency === "USD" ? "$ 100.00" :
                     currency === "KHR" ? "៛ 100.00" :
                     currency === "THB" ? "฿ 100.00" : "€ 100.00"}
                  </h2>
                  <p className="text-xs text-slate-400 mt-2">
                    Current currency: {currency}
                  </p>
                </div>

                <div>
                  <label className={labelStyle}>Currency Position</label>
                  <select className={inputStyle}>
                    <option>Before amount</option>
                    <option>After amount</option>
                  </select>
                </div>

              </div>
            </div>
          )}

          {/* RECEIPT SETTINGS */}
          {activeTab === "receipt" && (
            <div className="bg-white border border-slate-200 rounded-xl">

              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold text-lg text-slate-800">
                  Receipt Settings
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Customize how your customer receipts look.
                </p>
              </div>

              <div className="p-6 space-y-5">

                {renderInput("Receipt Title", receipt.title,
                  e => update(setReceipt, "title", e.target.value))}

                <div>
                  <label className={labelStyle}>Footer Message</label>
                  <textarea
                    rows="3"
                    className={inputStyle}
                    value={receipt.footer}
                    onChange={e => update(setReceipt, "footer", e.target.value)}
                  />
                </div>

                <div className="border rounded-xl p-5 space-y-5">
                  <h3 className="font-semibold text-slate-700">
                    Display Options
                  </h3>

                  {[
                    ["logo", "Show Shop Logo"],
                    ["phone", "Show Phone Number"],
                    ["address", "Show Shop Address"],
                  ].map(([key, label]) => (
                    <label key={key} className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">{label}</span>
                      <input
                        type="checkbox"
                        checked={receipt[key]}
                        onChange={e =>
                          update(setReceipt, key, e.target.checked)
                        }
                        className="w-4 h-4 accent-blue-600"
                      />
                    </label>
                  ))}
                </div>

                {/* Receipt Preview */}
                <div className="border border-dashed border-slate-300 rounded-xl p-6 max-w-sm mx-auto text-center">
                  <Receipt size={28} className="mx-auto text-slate-400" />
                  {receipt.logo && (
                    <p className="text-xs text-slate-400 mt-2">SHOP LOGO</p>
                  )}
                  <h3 className="font-bold mt-3">{receipt.title}</h3>
                  {receipt.address && (
                    <p className="text-xs text-slate-500 mt-2">{shop.address}</p>
                  )}
                  {receipt.phone && (
                    <p className="text-xs text-slate-500">{shop.phone}</p>
                  )}
                  <div className="border-t border-dashed my-5" />
                  <p className="text-sm text-slate-500">Receipt Preview</p>
                  <div className="border-t border-dashed my-5" />
                  <p className="text-xs text-slate-500">{receipt.footer}</p>
                </div>

              </div>
            </div>
          )}

          {/* Bottom Action */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex justify-end gap-3">
            <button
              onClick={() => setActiveTab("shop")}
              className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-600 text-sm hover:bg-slate-50"
            >
              Cancel
            </button>

            <button className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold">
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
