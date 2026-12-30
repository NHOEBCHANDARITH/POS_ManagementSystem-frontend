import { NavLink, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { preloadRoute } from "../routes/routeModules";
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
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Categories", path: "/categories", icon: Layers },
  { name: "Inventory", path: "/inventory", icon: Warehouse },
  { name: "POS Checkout", path: "/checkout", icon: ShoppingCart },
  { name: "Sales History", path: "/sales", icon: Receipt },
  { name: "Sales Report", path: "/reports", icon: ChartColumn },
  { name: "Users & Roles", path: "/users", icon: Users },
  { name: "Activity Logs", path: "/activity-logs", icon: Activity },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  displayName = "Admin User",
  roleLabel = "Administrator",
  user,
  onLogout,
}) {
  const location = useLocation();

  const initial = displayName.charAt(0).toUpperCase();
  const labelClass = collapsed ? "lg:hidden" : "";
  const handleLogout = async () => {
    if (typeof onLogout !== "function") return;

    const isDark = document.documentElement.classList.contains("dark");

    const result = await Swal.fire({
      title: "Confirm Logout",
      text: "Are you sure you want to log out of your account?",
      icon: "warning",
      iconColor: "#ef4444",

      background: isDark ? "#1e293b" : "#ffffff",
      color: isDark ? "#f1f5f9" : "#0f172a",

      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",

      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",

      reverseButtons: true,
      focusCancel: true,

      width: 420,
      padding: "24px",

      customClass: {
        popup: "rounded-2xl",
        confirmButton: "rounded-lg",
        cancelButton: "rounded-lg",
      },

      showLoaderOnConfirm: true,

      allowOutsideClick: () => !Swal.isLoading(),
      allowEscapeKey: () => !Swal.isLoading(),

      preConfirm: async () => {
        try {
          const success = await onLogout();

          if (success === false) {
            Swal.showValidationMessage("Logout failed. Please try again.");
            return false;
          }

          return true;
        } catch {
          Swal.showValidationMessage("Logout failed. Please try again.");

          return false;
        }
      },
    });

    // Success Alert
    if (result.isConfirmed) {
      await Swal.fire({
        icon: "success",
        title: "Logout Successful",
        text: "You have been logged out successfully.",

        background: isDark ? "#1e293b" : "#ffffff",
        color: isDark ? "#f1f5f9" : "#0f172a",

        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,

        customClass: {
          popup: "rounded-2xl",
        },
      });
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
          className="
            fixed inset-0 z-40
            bg-slate-950/50 backdrop-blur-sm
            lg:hidden
          "
        />
      )}

      {/* Sidebar */}
      <aside
        aria-label="Main navigation"
        className={`
    fixed left-0 top-0 z-50
    flex h-dvh w-72 flex-col
    bg-white text-slate-700
    border-r border-slate-200
    dark:bg-[#020617]
    dark:text-slate-300
    dark:border-slate-800
    transition-all duration-300
    lg:max-w-none
    max-w-[85vw]
    ${collapsed ? "lg:w-20" : "lg:w-64"}

    ${mobileOpen
            ? "visible translate-x-0"
            : "invisible -translate-x-full lg:visible lg:translate-x-0"
          }
  `}
      >
        {/* Logo / Brand */}
        <div
          className="
            flex h-[72px] shrink-0
            items-center justify-between
            border-b border-slate-200 px-4
            dark:border-slate-800
          "
        >
          <div
            className={`
              flex min-w-0 items-center gap-3
              ${collapsed ? "lg:w-full lg:justify-center" : ""}
            `}
          >
            <div
              className="
                flex size-11 shrink-0
                items-center justify-center
                rounded-xl bg-[#2563EB]
                text-white shadow-sm
              "
            >
              <Store size={23} strokeWidth={1.8} />
            </div>

            <div className={`min-w-0 ${labelClass}`}>
              <h2
                className="
                  truncate text-lg font-bold
                  tracking-tight text-[#081a42]
                  dark:text-white
                "
              >
                PTC POS
              </h2>

              <p
                className="
                  truncate text-xs text-slate-500
                  dark:text-slate-400
                "
              >
                Accessories Management
              </p>
            </div>
          </div>

          {/* Mobile Close */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="
              flex size-9 shrink-0
              items-center justify-center
              rounded-lg text-slate-500
              transition-all duration-200
              hover:bg-slate-100
              hover:text-blue-600
              active:scale-95
              dark:text-slate-400
              dark:hover:bg-slate-800
              dark:hover:text-white
              lg:hidden
            "
          >
            <X size={21} />
          </button>
        </div>

        {/* Collapse Button */}
        <div
          className={`
            hidden shrink-0 px-3 pt-4 lg:flex
            ${collapsed ? "justify-center" : "justify-end"}
          `}
        >
          <button
            type="button"
            onClick={() => setCollapsed((old) => !old)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="
              flex size-9 items-center justify-center
              rounded-xl border border-slate-200
              bg-slate-50 text-slate-500

              transition-all duration-200
              hover:border-blue-200
              hover:bg-blue-50
              hover:text-blue-600
              active:scale-95

              dark:border-slate-700
              dark:bg-slate-800
              dark:text-slate-400
              dark:hover:bg-blue-500/15
              dark:hover:text-blue-400

              focus-visible:outline-2
              focus-visible:outline-blue-500
            "
          >
            <ChevronLeft
              size={20}
              className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {/* Navigation */}
        <nav
          className="
            min-h-0 flex-1 space-y-1.5
            overflow-y-auto px-3 py-5
          "
        >
          <p
            className={`
              mb-3 px-3 text-[11px]
              font-semibold uppercase
              tracking-[0.12em]
              text-slate-400
              dark:text-slate-500
              ${labelClass}
            `}
          >
            Workspace
          </p>

          {menuItems.filter((item) => item.path !== "/inventory" || ["admin", "manager"].includes(String(user?.role || "").toLowerCase())).map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                title={item.name}
                aria-label={item.name}
                onPointerDown={() => preloadRoute(item.path)}
                onMouseEnter={() => preloadRoute(item.path)}
                onFocus={() => preloadRoute(item.path)}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => {
                  const active =
                    isActive || (item.path === "/" && location.pathname === "/dashboard");

                  return `
                    group relative flex min-h-11
                    items-center gap-3
                    rounded-xl px-3 py-2.5
                    text-sm font-medium

                    transition-all duration-200
                    active:scale-[0.98]
                    focus-visible:outline-2
                    focus-visible:outline-blue-500

                    ${collapsed ? "lg:justify-center lg:px-0" : ""}

                    ${active
                      ? `
                          bg-blue-50 text-[#2563EB]
                          font-semibold
                          hover:bg-blue-100

                          dark:bg-[#2563EB]
                          dark:text-white
                          dark:hover:bg-blue-700
                        `
                      : `
                          text-slate-600
                          hover:bg-slate-100
                          hover:text-blue-600

                          dark:text-slate-400
                          dark:hover:bg-slate-800
                          dark:hover:text-white
                        `
                    }
                  `;
                }}
              >
                <Icon size={20} strokeWidth={1.8} className="shrink-0" />

                <span className={`min-w-0 flex-1 truncate ${labelClass}`}>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div
          className="
            shrink-0 space-y-3
            border-t border-slate-200 p-3
            dark:border-slate-800
          "
        >
          {/* Profile */}
          <div
            className={`
              flex items-center gap-3
              rounded-xl border border-slate-100
              bg-slate-50 p-2.5

              dark:border-slate-800
              dark:bg-slate-900

              ${collapsed ? "lg:justify-center lg:p-1.5" : ""}
            `}
          >
            <div
              className="
                flex size-10 shrink-0
                items-center justify-center
                rounded-full bg-blue-600
                font-semibold text-white
              "
            >
              {initial}
            </div>

            <div className={`min-w-0 ${labelClass}`}>
              <p
                className="
                  truncate text-sm font-semibold
                  text-slate-800
                  dark:text-white
                "
              >
                {displayName}
              </p>

              <p
                className="
                  truncate text-xs text-slate-500
                  dark:text-slate-400
                "
              >
                {roleLabel}
              </p>
            </div>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={!onLogout}
            title="Logout"
            aria-label="Logout"
            className={`
    flex min-h-11 w-full
    items-center gap-3
    rounded-xl px-3 py-2.5
    text-sm font-medium

    text-red-600
    transition-all duration-200
    enabled:hover:bg-red-50
    enabled:hover:text-red-700
    enabled:active:scale-[0.98]

    dark:text-red-400
    dark:enabled:hover:bg-red-500/10
    dark:enabled:hover:text-red-300

    disabled:cursor-not-allowed
    disabled:opacity-50
    focus-visible:outline-2
    focus-visible:outline-red-500

    ${collapsed ? "lg:justify-center lg:px-0" : ""}
  `}
          >
            <LogOut size={20} className="shrink-0" />

            <span className={labelClass}>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
