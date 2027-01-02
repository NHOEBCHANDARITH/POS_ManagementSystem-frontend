import { useMemo, useState } from "react";
import StatCard from "../../components/Users/StatCard";
import AddUserForm from "../../components/Users/AddUserForm";
import UsersTable from "../../components/Users/UsersTable";
import RoleModal from "../../components/Users/RoleModal";
import { useUsers } from "../../hooks/useUsers";
import { COUNTERS_INFO, ROLE_TABS, SYSTEM_STATUS } from "../../data/users";

export default function UsersRolesPage() {
  const { users, addUser, updateRole, stats, initials } = useUsers();
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);

  const counts = {
    all: stats.total,
    super: stats.superAdmins,
    manager: stats.managers,
    cashier: stats.cashiers,
  };

  const visible = useMemo(() => {
    const role = ROLE_TABS.find((t) => t.key === tab)?.role;
    const q = query.trim().toLowerCase();
    return users.filter(
      (u) =>
        (!role || u.role === role) &&
        (!q || [u.name, u.email, u.role].some((v) => v.toLowerCase().includes(q)))
    );
  }, [users, tab, query]);

  return (
    <div className="min-h-screen">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <h1 className="text-xl font-semibold tracking-tight">Users &amp; Roles Management</h1>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
          <span
            className={`h-1.5 w-1.5 rounded-full ${SYSTEM_STATUS.ok ? "bg-emerald-500" : "bg-red-500"}`}
          />
          {SYSTEM_STATUS.label}
        </span>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <StatCard
            label="Total Store Staff"
            value={stats.total}
            hint={`${stats.superAdmins} Super Admin · ${stats.managers} Manager · ${stats.cashiers} Cashier`}
          />
          <StatCard label="Active Today" value={stats.activeToday} hint={COUNTERS_INFO} />
          <StatCard
            label="Pending Setup"
            value={stats.pending}
            hint={`${stats.elevation} elevation · ${stats.pin} PIN required`}
            hintClassName="text-amber-700"
          />
        </div>

        <AddUserForm onAdd={addUser} />

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="-mx-1 overflow-x-auto px-1">
              <div
                role="tablist"
                className="inline-flex gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1"
              >
                {ROLE_TABS.map((t) => (
                  <button
                    key={t.key}
                    role="tab"
                    aria-selected={tab === t.key}
                    onClick={() => setTab(t.key)}
                    className={`whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition ${
                      tab === t.key
                        ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {t.label} ({counts[t.key]})
                  </button>
                ))}
              </div>
            </div>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, or role..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20 lg:w-72"
            />
          </div>

          <UsersTable users={visible} initials={initials} onAction={setEditing} />
        </section>
      </main>

      {editing && <RoleModal user={editing} onClose={() => setEditing(null)} onSave={updateRole} />}
    </div>
  );
}
