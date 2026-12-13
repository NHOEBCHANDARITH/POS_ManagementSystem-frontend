import { useState } from "react";

import { Menu, Search, Bell, ChevronDown, Moon, Sun } from "lucide-react";

export default function Header({
  onMenuClick,
  title,
  theme = "light",
  onThemeToggle,
  onSearch,
  displayName = "Admin User",
  roleLabel = "Administrator",
  onProfile,
  onNotifications,
}) {
  const [search, setSearch] = useState("");
  const [searchError, setSearchError] = useState(false);

  const initial = displayName.charAt(0).toUpperCase();

  const iconButtonClass = `
    relative flex size-10 shrink-0
    items-center justify-center
    rounded-xl text-slate-500
    transition-all duration-200
    enabled:hover:bg-blue-50
    enabled:hover:text-blue-600
    enabled:active:scale-95
    focus-visible:outline-2
    focus-visible:outline-blue-500
    disabled:opacity-50
    dark:text-slate-400
    dark:enabled:hover:bg-slate-700
    dark:enabled:hover:text-blue-400
  `;

  function handleSubmit(event) {
    event.preventDefault();

    if (!search.trim()) return;

    const found = onSearch?.(search);
    setSearchError(!found);

    if (found) setSearch("");
  }

  return (
    <header
      className="
        sticky top-0 z-30
        flex h-16 w-full min-w-0
        items-center justify-between gap-3
        border-b border-slate-200
        bg-white/95 px-4
        backdrop-blur-xl
        transition-colors duration-300
        sm:h-[72px] sm:px-6
        xl:px-8
        dark:border-slate-800
        dark:bg-[#1e293b]/95
      "
    >
      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">
        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className={`${iconButtonClass} lg:hidden`}
        >
          <Menu size={23} />
        </button>

        {/* Page Title */}
        <div className="min-w-0">
          <h1
            className="
              truncate text-lg font-bold
              tracking-tight text-slate-900
              sm:text-xl xl:text-2xl
              dark:text-white
            "
          >
            {title}
          </h1>

          <p
            className="
              hidden truncate text-xs
              text-slate-500 sm:block
              dark:text-slate-400
            "
          >
            PTC Accessories Management
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-3">
        {/* Search */}
        <form
          onSubmit={handleSubmit}
          className={`
            hidden items-center gap-2
            rounded-xl border
            bg-slate-50 px-3 py-2.5
            transition-all duration-200
            focus-within:border-blue-500
            focus-within:ring-2
            focus-within:ring-blue-500/10
            md:flex
            dark:bg-slate-900/70
            ${
              searchError
                ? "border-red-500"
                : "border-slate-200 dark:border-slate-700"
            }
          `}
        >
          <Search
            size={18}
            className="shrink-0 text-slate-400"
            aria-hidden="true"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setSearchError(false);
            }}
            placeholder="Find a page..."
            aria-label="Search pages"
            aria-invalid={searchError}
            title={searchError ? "Page not found" : "Search pages"}
            className="
              w-28 bg-transparent
              text-sm text-slate-800
              outline-none
              placeholder:text-slate-400
              xl:w-44
              dark:text-slate-200
            "
          />
        </form>

        {/* Dark / Light Mode Button */}
        {/* <button
          type="button"
          onClick={onThemeToggle}
          title={theme === "dark" ? "Light Mode" : "Dark Mode"}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          className={iconButtonClass}
        >
          {theme === "dark" ? (
            <Sun size={21} className="text-amber-400" />
          ) : (
            <Moon size={21} />
          )}
        </button> */}
        <button
          type="button"
          onClick={onThemeToggle}
          title={theme === "dark" ? "Light Mode" : "Dark Mode"}
          aria-label="Toggle color theme"
          className="
    flex size-10 items-center justify-center
    rounded-xl border border-slate-200
    bg-slate-50 text-slate-600

    transition-all duration-200
    hover:bg-blue-50 hover:text-blue-600
    active:scale-95

    dark:border-slate-700
    dark:bg-slate-800
    dark:text-amber-400
    dark:hover:bg-slate-700
  "
        >
          {theme === "dark" ? <Sun size={21} /> : <Moon size={21} />}
        </button>

        {/* Notification */}
        <button
          type="button"
          onClick={onNotifications}
          disabled={!onNotifications}
          title="Notifications"
          aria-label="Notifications"
          className={iconButtonClass}
        >
          <Bell size={21} />
        </button>

        {/* Divider */}
        <div
          className="
            mx-1 hidden h-8 w-px
            bg-slate-200 sm:block
            dark:bg-slate-700
          "
        />

        {/* Profile */}
        <button
          type="button"
          onClick={onProfile}
          disabled={!onProfile}
          aria-label="User profile"
          className="
            flex items-center gap-3
            rounded-xl p-1.5
            transition-all duration-200
            enabled:hover:bg-slate-100
            enabled:active:scale-[0.98]
            dark:enabled:hover:bg-slate-700
          "
        >
          {/* Avatar */}
          <div
            className="
              flex size-9 shrink-0
              items-center justify-center
              rounded-full bg-blue-600
              text-sm font-semibold text-white
              ring-4 ring-blue-50
              sm:size-10
              dark:ring-blue-500/10
            "
          >
            {initial}
          </div>

          {/* User Information */}
          <div className="hidden text-left xl:block">
            <p
              className="
                max-w-32 truncate
                text-sm font-semibold text-slate-800
                dark:text-slate-100
              "
            >
              {displayName}
            </p>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {roleLabel}
            </p>
          </div>

          {onProfile && (
            <ChevronDown size={16} className="hidden text-slate-400 xl:block" />
          )}
        </button>
      </div>
    </header>
  );
}
