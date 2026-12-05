
import { NavLink} from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Layers,
  Warehouse,
  ShoppingCart,
  Receipt,
  ChartColumn,
  Users,
  Activity,
  Settings,
  LogOut,
  ChevronLeft,
  Store,
  X,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Categories", path: "/categories", icon: Layers },
  { name: "Inventory", path: "/inventory", icon: Warehouse },
  { name: "POS Checkout", path: "/checkout", icon: ShoppingCart },
  { name: "Sales History", path: "/sales", icon: Receipt },
  { name: "Sales Report", path: "/reports", icon: ChartColumn },
  { name: "Users & Roles", path: "/users", icon: Users },
  { name: "Activity Logs", path: "/logs", icon: Activity },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen flex-col
          bg-slate-900 text-slate-300
          transition-all duration-300
          ${collapsed ? "w-20" : "w-64"}
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-700 px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Store size={22} />
            </div>

            {!collapsed && (
              <div className="whitespace-nowrap">
                <h1 className="text-lg font-bold text-white">
                  POS SYSTEM
                </h1>
                <p className="text-xs text-slate-400">
                  Management Panel
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Collapse Button */}
        <div className="hidden justify-end px-3 pt-4 lg:flex">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-lg p-2 hover:bg-slate-700 hover:text-white"
          >
            <ChevronLeft
              size={20}
              className={`transition-transform ${
                collapsed ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {!collapsed && (
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Main Menu
            </p>
          )}

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.name : ""}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={20} className="shrink-0" />

                {!collapsed && (
                  <span className="whitespace-nowrap">
                    {item.name}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Logout & User */}
        <div className="border-t border-slate-700 p-3">
          <button
            onClick={() => console.log("Logout clicked")}
            title={collapsed ? "Logout" : ""}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={20} className="shrink-0" />

            {!collapsed && <span>Logout</span>}
          </button>

          {!collapsed && (
            <div className="mt-3 flex items-center gap-3 rounded-xl bg-slate-800 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                A
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  Admin User
                </p>
                <p className="text-xs text-slate-400">
                  Administrator
                </p>
              </div>
            </div>
          )}
        </div>
      </aside>
      {/* Main Content */}
    </>
  );
}
