import { useEffect, useState } from "react";
import { ROLES } from "../../data/users";

export default function RoleModal({ user, onClose, onSave }) {
  const [role, setRole] = useState(user.role);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-0 sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl"
      >
        <h3 className="text-base font-semibold">Edit role</h3>
        <p className="mt-0.5 text-xs text-slate-500">
          {user.name} · {user.email}
        </p>

        <div className="mt-4 space-y-2">
          {ROLES.map((r) => (
            <label
              key={r}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition ${
                role === r ? "border-brand bg-brand/5" : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              <input
                type="radio"
                name="role"
                checked={role === r}
                onChange={() => setRole(r)}
                className="accent-[#1f3fbf]"
              />
              {r}
            </label>
          ))}
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onSave(user.id, role);
              onClose();
            }}
            className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
