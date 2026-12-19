import { useState } from "react";
import { ROLES } from "../../data/users";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AddUserForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", email: "", role: "Cashier" });
  const [errors, setErrors] = useState({});

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!EMAIL_RE.test(form.email.trim())) next.email = "Enter a valid email";
    setErrors(next);
    if (Object.keys(next).length) return;
    onAdd(form);
    setForm({ name: "", email: "", role: "Cashier" });
  };

  const inputClass = (err) =>
    `h-10 w-full rounded-lg border bg-slate-50 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20 ${
      err ? "border-red-400" : "border-slate-200"
    }`;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-lg font-semibold">Add User</h2>
      <p className="text-xs text-slate-500">
        Create a new store staff account and assign their POS role
      </p>

      <form
        onSubmit={submit}
        noValidate
        className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_200px_auto] lg:items-end"
      >
        <div>
          <label htmlFor="name" className="mb-1 block text-xs font-medium text-slate-600">
            Full Name
          </label>
          <input
            id="name"
            value={form.name}
            onChange={set("name")}
            placeholder="e.g. Sokha Lim"
            className={inputClass(errors.name)}
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-xs font-medium text-slate-600">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="sokha.lim@kimhang.io"
            className={inputClass(errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="role" className="mb-1 block text-xs font-medium text-slate-600">
            Role
          </label>
          <select id="role" value={form.role} onChange={set("role")} className={inputClass(false)}>
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand/40 sm:col-span-2 lg:col-span-1"
        >
          <svg
            viewBox="0 0 20 20"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <circle cx="8" cy="7" r="3" />
            <path d="M2.5 16c.5-3 3-4.5 5.5-4.5S13 13 13.5 16M16 6v5M13.5 8.5h5" />
          </svg>
          Add User
        </button>
      </form>
    </section>
  );
}
