
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../Layout/sidebar";
import Header from "../Layout/Header";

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

export default function POSLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        <Header
          title={pageTitles[location.pathname] || "Dashboard"}
          onMenuClick={() => setMobileOpen(true)}
        />
        <main className="pt-20 p-4 sm:p-6">
          <Outlet />
          
        </main>
      </div>
    </div>
  );
}
