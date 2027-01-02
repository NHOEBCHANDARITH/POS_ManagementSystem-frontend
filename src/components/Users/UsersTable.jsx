import { Avatar, RoleBadge, StatusBadge } from "./Badges";

const actionLabel = (user) => (user.role === "Super Admin" ? "Manage" : "Edit Role");

function ActionButton({ user, onAction, className = "" }) {
  return (
    <button
      onClick={() => onAction(user)}
      className={`rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-800 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand/30 ${className}`}
    >
      {actionLabel(user)}
    </button>
  );
}

function Person({ user, initials }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar user={user} initials={initials} />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">{user.name}</p>
        <p className="truncate text-xs text-slate-500">{user.email}</p>
      </div>
    </div>
  );
}

export default function UsersTable({ users, initials, onAction }) {
  if (users.length === 0) {
    return <p className="px-4 py-12 text-center text-sm text-slate-500">No staff match your search.</p>;
  }

  return (
    <>
      {/* Mobile: stacked cards */}
      <ul className="divide-y divide-slate-100 md:hidden">
        {users.map((u) => (
          <li key={u.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <Person user={u} initials={initials} />
              <ActionButton user={u} onAction={onAction} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <RoleBadge role={u.role} />
              <StatusBadge status={u.status} />
              <span className="ml-auto font-mono text-xs text-slate-500">{u.lastActive}</span>
            </div>
          </li>
        ))}
      </ul>

      {/* Tablet / desktop: table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[640px] text-left">
          <thead className="border-y border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
            <tr>
              <th className="px-5 py-3 font-medium">Staff</th>
              <th className="px-3 py-3 font-medium">Assigned Role</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3 font-medium">Last Active</th>
              <th className="px-5 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((u) => (
              <tr key={u.id} className="transition hover:bg-slate-50/70">
                <td className="px-5 py-3">
                  <Person user={u} initials={initials} />
                </td>
                <td className="px-3 py-3"><RoleBadge role={u.role} /></td>
                <td className="px-3 py-3"><StatusBadge status={u.status} /></td>
                <td className="px-3 py-3 font-mono text-xs text-slate-500">{u.lastActive}</td>
                <td className="px-5 py-3 text-right"><ActionButton user={u} onAction={onAction} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
