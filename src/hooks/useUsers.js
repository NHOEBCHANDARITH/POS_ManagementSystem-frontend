import { useMemo, useState } from "react";
import { initialUsers } from "../data/users";

const initials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

export function useUsers() {
  const [users, setUsers] = useState(initialUsers);

  const addUser = ({ name, email, role }) => {
    setUsers((prev) => [
      {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        role,
        status: "pin", // new accounts must set a PIN first
        lastActive: "just now",
        color: "bg-slate-400",
      },
      ...prev,
    ]);
  };

  const updateRole = (id, role) =>
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role, status: u.status === "elevation" ? "active" : u.status } : u))
    );

  const stats = useMemo(() => {
    const byRole = (r) => users.filter((u) => u.role === r).length;
    const elevation = users.filter((u) => u.status === "elevation").length;
    const pin = users.filter((u) => u.status === "pin").length;
    return {
      total: users.length,
      superAdmins: byRole("Super Admin"),
      managers: byRole("Store Manager"),
      cashiers: byRole("Cashier"),
      activeToday: users.filter((u) => u.status === "active").length,
      elevation,
      pin,
      pending: elevation + pin,
    };
  }, [users]);

  return { users, addUser, updateRole, stats, initials };
}
