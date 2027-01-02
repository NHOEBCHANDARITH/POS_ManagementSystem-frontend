
export const ROLES = ["Super Admin", "Store Manager", "Cashier"];

export const ROLE_TABS = [
  { key: "all", label: "All", role: null },
  { key: "super", label: "Super Admin", role: "Super Admin" },
  { key: "manager", label: "Store Manager", role: "Store Manager" },
  { key: "cashier", label: "Cashier", role: "Cashier" },
];

export const STATUS = {
  active: { label: "Active", dot: "bg-emerald-500", pill: "bg-emerald-50 text-emerald-700" },
  elevation: { label: "Elevation Pending", dot: "bg-amber-500", pill: "bg-amber-100 text-amber-800" },
  pin: { label: "PIN Required", dot: "bg-red-500", pill: "bg-red-100 text-red-700" },
};

export const ROLE_STYLES = {
  "Super Admin": "bg-indigo-50 text-indigo-700",
  "Store Manager": "bg-slate-100 text-slate-700",
  Cashier: "bg-slate-100 text-slate-700",
};

export const AVATAR_COLORS = ["bg-blue-700", "bg-teal-700", "bg-emerald-700", "bg-violet-700", "bg-slate-400"];

export const SYSTEM_STATUS = { label: "Systems Nominal", ok: true };

// Static info that doesn't come from the user list (e.g. from your POS/counters service).
export const COUNTERS_INFO = "Counters 1–3 staffed";

export const initialUsers = [
  { id: 1, name: "Kimhang", email: "kimhang@kimhang.io", role: "Super Admin", status: "active", lastActive: "2m ago", color: "bg-blue-700" },
  { id: 2, name: "Linh Tran", email: "linh.tran@kimhang.io", role: "Store Manager", status: "elevation", lastActive: "18m ago", color: "bg-teal-700" },
  { id: 3, name: "Priya Nair", email: "priya.nair@kimhang.io", role: "Cashier", status: "active", lastActive: "41m ago", color: "bg-teal-700" },
  { id: 4, name: "Marcus Vance", email: "marcus.vance@kimhang.io", role: "Cashier", status: "active", lastActive: "1h ago", color: "bg-emerald-700" },
  { id: 5, name: "Daniel Cho", email: "daniel.cho@kimhang.io", role: "Super Admin", status: "active", lastActive: "3h ago", color: "bg-blue-700" },
  { id: 6, name: "Elena Rostova", email: "elena.r@kimhang.io", role: "Cashier", status: "pin", lastActive: "1d ago", color: "bg-slate-400" },
  { id: 7, name: "Sophea Chan", email: "sophea.chan@kimhang.io", role: "Store Manager", status: "active", lastActive: "5m ago", color: "bg-violet-700" },
  { id: 8, name: "Rithy Sok", email: "rithy.sok@kimhang.io", role: "Store Manager", status: "active", lastActive: "27m ago", color: "bg-teal-700" },
  { id: 9, name: "Dara Keo", email: "dara.keo@kimhang.io", role: "Cashier", status: "active", lastActive: "12m ago", color: "bg-emerald-700" },
  { id: 10, name: "Nary Pich", email: "nary.pich@kimhang.io", role: "Cashier", status: "active", lastActive: "34m ago", color: "bg-blue-700" },
  { id: 11, name: "Vannak Heng", email: "vannak.heng@kimhang.io", role: "Cashier", status: "active", lastActive: "52m ago", color: "bg-violet-700" },
  { id: 12, name: "Sreyleak Mao", email: "sreyleak.mao@kimhang.io", role: "Cashier", status: "active", lastActive: "1h ago", color: "bg-teal-700" },
  { id: 13, name: "Bora Lim", email: "bora.lim@kimhang.io", role: "Cashier", status: "active", lastActive: "2h ago", color: "bg-emerald-700" },
  { id: 14, name: "Chenda Yim", email: "chenda.yim@kimhang.io", role: "Cashier", status: "active", lastActive: "4h ago", color: "bg-blue-700" },
];
