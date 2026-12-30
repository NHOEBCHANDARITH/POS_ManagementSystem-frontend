import { Suspense, useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import Sidebar from "../Layout/sidebar";
import Header from "../Layout/Header";
import { getCurrentUser } from "../services/authService";
import { preloadRoute } from "../routes/routeModules";

const pageTitles = {
  "/": "Dashboard",
  "/dashboard": "Dashboard",
  "/products": "Products",
  "/categories": "Categories",
  "/inventory": "Inventory",
  "/checkout": "POS Checkout",
  "/sales": "Sales History",
  "/reports": "Sales Report",
  "/users": "Users & Roles",
  "/logs": "Activity Logs",
  "/settings": "Settings",
};

const roleNames = {
  admin: "Administrator",
  manager: "Manager",
  cashier: "Cashier",
};

function getInitialTheme() {
  try {
    return localStorage.getItem("pos-theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export default function POSLayout({ user, onLogout, onProfile, onNotifications }) {
  const currentUser = user || getCurrentUser();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  const location = useLocation();
  const navigate = useNavigate();

  const displayName = currentUser?.full_name || currentUser?.name || "Admin User";
  const roleLabel = currentUser
    ? roleNames[currentUser.role] || currentUser.role_record?.name || "Staff"
    : "Administrator";

  const title =
    pageTitles[location.pathname] ||
    pageTitles[`/${location.pathname.split("/")[1]}`] ||
    "Dashboard";

  // Save theme preference
  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;

    try {
      localStorage.setItem("pos-theme", theme);
    } catch (error) {
      console.error("Cannot save theme:", error);
    }
  }, [theme]);

  // Toggle Dark / Light Mode
  function toggleTheme() {
    setTheme((previous) => (previous === "dark" ? "light" : "dark"));
  }
  // logout
  // Handle Logout
  async function handleLogout() {
    try {
      // Call logout function from parent if available
      if (typeof onLogout === "function") {
        const success = await onLogout();

        if (success === false) {
          return false;
        }
      }

      // Remove authentication data
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");

      // Close mobile sidebar
      setMobileOpen(false);

      // Redirect to login
      navigate("/auth/login", { replace: true });

      return true;
    } catch (error) {
      console.error("Logout failed:", error);
      return false;
    }
  }
  // Close mobile sidebar with Escape key
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Search page navigation
  function handleSearch(value) {
    const query = value.trim().toLowerCase();

    if (!query) return false;

    const result = Object.entries(pageTitles).find(([, name]) =>
      name.toLowerCase().includes(query)
    );

    if (result) {
      preloadRoute(result[0]);
      navigate(result[0]);
      return true;
    }

    return false;
  }

  return (
    <div
      className="
      min-h-dvh w-full
      bg-[#edf3fc] font-sans text-slate-900
      transition-colors duration-300
      dark:bg-slate-900 dark:text-slate-100
    "
    >
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        displayName={displayName}
        roleLabel={roleLabel}
        user={currentUser}
        onLogout={handleLogout}
      />

      <div
        className={`
        min-h-dvh min-w-0
        transition-[padding] duration-300
        ${collapsed ? "lg:pl-20" : "lg:pl-64"}
      `}
      >
        <Header
          title={title}
          theme={theme}
          onThemeToggle={toggleTheme}
          onMenuClick={() => setMobileOpen(true)}
          onSearch={handleSearch}
          displayName={displayName}
          roleLabel={roleLabel}
          onProfile={onProfile}
          onNotifications={onNotifications}
        />

        <main className="min-w-0 p-4 sm:p-6 xl:p-8">
          <Suspense fallback={<PageLoading />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

function PageLoading() {
  return (
    <div role="status" aria-label="Loading page" className="min-h-[420px] space-y-5">
      <span className="sr-only">Loading page…</span>
      <div className="h-8 w-48 animate-pulse rounded-md bg-slate-200 dark:bg-slate-700" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((key) => (
          <div key={key} className="h-24 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800" />
        ))}
      </div>
      <div className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800" />
    </div>
  );
}
