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
    const counts = {
      superAdmins: 0,
      managers: 0,
      cashiers: 0,
      activeToday: 0,
      elevation: 0,
      pin: 0,
    };
    for (const user of users) {
      if (user.role === "Super Admin") counts.superAdmins += 1;
      if (user.role === "Store Manager") counts.managers += 1;
      if (user.role === "Cashier") counts.cashiers += 1;
      if (user.status === "active") counts.activeToday += 1;
      if (user.status === "elevation") counts.elevation += 1;
      if (user.status === "pin") counts.pin += 1;
    }
    return {
      total: users.length,
      ...counts,
      pending: counts.elevation + counts.pin,
    };
  }, [users]);

  return { users, addUser, updateRole, stats, initials };
}
