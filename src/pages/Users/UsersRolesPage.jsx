import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  Plus,
  Search,
} from "lucide-react";

// Components
import StatCard from "../../components/Users/StatCard";
import UsersTable from "../../components/Users/UsersTable";
import RoleModal from "../../components/Users/RoleModal";

// Custom Hook
import { useUsers } from "../../hooks/useUsers";

// Data
import {
  COUNTERS_INFO,
  ROLE_TABS,
  SYSTEM_STATUS,
} from "../../data/users";

export default function UsersRolesPage() {
  const {
    users,
    updateRole,
    stats,
    initials,
  } = useUsers();

  // State
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);

  // Count Users by Role
  const counts = {
    all: stats.total,
    super: stats.superAdmins,
    manager: stats.managers,
    cashier: stats.cashiers,
  };

  // Search & Filter
  const visible = useMemo(() => {
    const role = ROLE_TABS.find(
      (t) => t.key === tab
    )?.role;

    const q = query.trim().toLowerCase();

    return users.filter((u) => {
      const matchRole = !role || u.role === role;

      const matchSearch =
        !q ||
        [u.name, u.email, u.role].some((value) =>
          String(value ?? "")
            .toLowerCase()
            .includes(q)
        );

      return matchRole && matchSearch;
    });
  }, [users, tab, query]);

  return (
    <section
      className="
        min-w-0 space-y-5
        text-slate-900
        dark:text-slate-100
      "
    >
      {/* ================= HEADER ================= */}

      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Users &amp; Roles
            </h1>

            <span
              className={`
                inline-flex items-center gap-1.5
                rounded-full px-2.5 py-1
                text-xs font-medium
                ${SYSTEM_STATUS.ok
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
                }
              `}
            >
              <span
                className={`
                  size-1.5 rounded-full
                  ${SYSTEM_STATUS.ok
                    ? "bg-emerald-500"
                    : "bg-red-500"
                  }
                `}
              />

              {SYSTEM_STATUS.label}
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage staff accounts, roles and permissions.
          </p>
        </div>

        {/* Add New Staff Button */}
        <Link
          to="/users/create"
          className="
            inline-flex min-h-11
            items-center justify-center
            gap-2 rounded-lg
            bg-blue-600 px-4
            text-sm font-semibold text-white
            shadow-sm transition
            hover:bg-blue-700
            active:scale-95
          "
        >
          <Plus size={19} />
          Add New Staff
        </Link>
      </header>

      {/* ================= STAT CARDS ================= */}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Store Staff"
          value={stats.total}
          hint={`${stats.superAdmins} Super Admin · ${stats.managers} Manager · ${stats.cashiers} Cashier`}
        />

        <StatCard
          label="Active Today"
          value={stats.activeToday}
          hint={COUNTERS_INFO}
        />

        <StatCard
          label="Pending Setup"
          value={stats.pending}
          hint={`${stats.elevation} elevation · ${stats.pin} PIN required`}
          hintClassName="text-amber-700"
        />
      </div>

      {/* ================= USERS TABLE ================= */}

      <section
        className="
          overflow-hidden rounded-2xl
          border border-slate-200
          bg-white shadow-sm
          dark:border-slate-700
          dark:bg-slate-800
        "
      >
        {/* Table Header */}

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-4
            p-4 sm:p-5
          "
        >
          <h2 className="text-lg font-bold">
            Staff List
          </h2>

          {/* Search */}

          <div className="relative w-full sm:w-72">
            <Search
              size={18}
              className="
                absolute left-3 top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, or role..."
              aria-label="Search staff"
              className="
                h-11 w-full
                rounded-lg
                border border-slate-300
                bg-white pl-10 pr-3
                text-sm outline-none
                transition
                placeholder:text-slate-400
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500/20
                dark:border-slate-600
                dark:bg-slate-900
                dark:text-white
              "
            />
          </div>
        </div>

        {/* ================= ROLE FILTER ================= */}

        <div className="overflow-x-auto px-4 pb-4 sm:px-5">
          <div
            role="group"
            aria-label="Filter by role"
            className="
              inline-flex gap-1
              rounded-xl
              border border-slate-200
              bg-slate-50 p-1
              dark:border-slate-700
              dark:bg-slate-900
            "
          >
            {ROLE_TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                aria-pressed={tab === t.key}
                onClick={() => setTab(t.key)}
                className={`
                  cursor-pointer
                  whitespace-nowrap
                  rounded-lg px-4 py-2
                  text-sm font-medium
                  transition-all
                  ${tab === t.key
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-white hover:text-blue-600 dark:text-slate-400 dark:hover:bg-slate-800"
                  }
                `}
              >
                {t.label} ({counts[t.key] ?? 0})
              </button>
            ))}
          </div>
        </div>

        {/* ================= TABLE CONTENT ================= */}

        <UsersTable
          users={visible}
          initials={initials}
          onAction={setEditing}
        />

        {/* ================= TABLE FOOTER ================= */}

        <footer
          className="
            border-t border-slate-200
            px-5 py-4
            text-sm text-slate-500
            dark:border-slate-700
            dark:text-slate-400
          "
        >
          Showing {visible.length} of {users.length} users
        </footer>
      </section>

      {/* ================= EDIT ROLE MODAL ================= */}

      {editing && (
        <RoleModal
          user={editing}
          onClose={() => setEditing(null)}
          onSave={updateRole}
        />
      )}
    </section>
  );
}
