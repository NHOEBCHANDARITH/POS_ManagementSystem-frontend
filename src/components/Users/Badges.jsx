import { ROLE_STYLES, STATUS } from "../../data/users";

export function Avatar({ user, initials }) {
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${user.color}`}
    >
      {initials(user.name)}
    </span>
  );
}

export function RoleBadge({ role }) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${ROLE_STYLES[role] ?? "bg-slate-100 text-slate-700"}`}
    >
      {role}
    </span>
  );
}

export function StatusBadge({ status }) {
  const s = STATUS[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium ${s.pill}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}
