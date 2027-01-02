import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRoundPlus,
  UserRound,
  IdCard,
  AtSign,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  BriefcaseBusiness,
  ShoppingCart,
  ChevronDown,
  ArrowLeft,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";
import Swal from "sweetalert2";
import api from "../../services/api";

const emptyForm = {
  full_name: "",
  staff_id: "",
  username: "",
  email: "",
  phone: "",
  role_id: "",
  password: "",
  password_confirmation: "",
  status: "1",
};

const roleMeta = {
  admin: { Icon: ShieldCheck, description: "System administration" },
  administrator: { Icon: ShieldCheck, description: "System administration" },
  manager: { Icon: BriefcaseBusiness, description: "Sales and inventory" },
  cashier: { Icon: ShoppingCart, description: "Checkout and payments" },
};

const fields = [
  {
    name: "full_name",
    label: "Full Name",
    Icon: UserRound,
    placeholder: "Enter full name",
    autoComplete: "name",
    maxLength: 150,
  },
  {
    name: "staff_id",
    label: "Staff ID",
    Icon: IdCard,
    placeholder: "STF-0004",
    maxLength: 30,
  },
  {
    name: "username",
    label: "Username",
    Icon: AtSign,
    placeholder: "Enter username",
    autoComplete: "username",
    maxLength: 100,
  },
  {
    name: "email",
    label: "Email",
    Icon: Mail,
    placeholder: "name@example.com",
    type: "email",
    autoComplete: "email",
    maxLength: 150,
  },
  {
    name: "phone",
    label: "Phone (optional)",
    Icon: Phone,
    placeholder: "Enter phone number",
    type: "tel",
    autoComplete: "tel",
    maxLength: 30,
    required: false,
  },
];

const labelClass = "mb-2 block text-sm font-semibold text-slate-800";
const controlClass =
  "flex h-12 w-full min-w-0 items-center gap-3 rounded-xl border bg-slate-50 px-3 transition-colors focus-within:bg-white focus-within:ring-2";
const borderClass = (error) =>
  error
    ? "border-red-500 focus-within:ring-red-100"
    : "border-slate-300 focus-within:border-blue-600 focus-within:ring-blue-100";

function FieldError({ name, error }) {
  return error ? (
    <p
      id={`${name}-error`}
      role="alert"
      className="mt-1.5 wrap-break-word text-xs text-red-600"
    >
      {error}
    </p>
  ) : null;
}

function Field({
  name,
  label,
  Icon,
  error,
  rightElement,
  required = true,
  ...props
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={name} className={labelClass}>
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>
      <div className={`${controlClass} ${borderClass(error)}`}>
        <Icon
          size={20}
          aria-hidden="true"
          className="shrink-0 text-slate-500"
        />
        <input
          {...props}
          id={name}
          name={name}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className="h-full w-full min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-sm placeholder:text-slate-400 disabled:opacity-60"
        />
        {rightElement}
      </div>
      <FieldError name={name} error={error} />
    </div>
  );
}

function SectionHeading({ number, title, description }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
        {number}
      </span>
      <div>
        <h2 className="text-base font-bold text-[#081a42]">{title}</h2>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Register() {
  const [form, setForm] = useState({ ...emptyForm });
  const [roles, setRoles] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [rolesError, setRolesError] = useState("");
  const [retry, setRetry] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const submitLock = useRef(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    async function loadRoles() {
      setLoadingRoles(true);
      setRolesError("");
      try {
        const { data } = await api.get("/users/roles", {
          signal: controller.signal,
        });
        if (!active) return;
        const list = data?.data;
        if (!Array.isArray(list)) throw new Error("Unexpected roles response");
        setRoles(list);
        setForm((current) => ({
          ...current,
          role_id: list.some((role) => String(role.id) === current.role_id)
            ? current.role_id
            : "",
        }));
        if (!list.length)
          setRolesError(
            "No staff roles are available. Contact your administrator.",
          );
      } catch (error) {
        if (!active) return;
        setRoles([]);
        setRolesError(
          error.response?.data?.message ||
            "Unable to load staff roles. Check your Admin session and API connection.",
        );
      } finally {
        if (active) setLoadingRoles(false);
      }
    }
    loadRoles();
    return () => {
      active = false;
      controller.abort();
    };
  }, [retry]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({
      ...current,
      [name]: undefined,
      ...(name === "password" ? { password_confirmation: undefined } : {}),
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitLock.current || loadingRoles || !roles.length) return;
    const errors = {};
    for (const name of [
      "full_name",
      "staff_id",
      "username",
      "email",
      "role_id",
      "password",
      "password_confirmation",
    ]) {
      if (!String(form[name]).trim()) errors[name] = "This field is required.";
    }
    const email = form.email.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.email = "Enter a valid email address.";
    if (form.password && form.password.length < 8)
      errors.password = "Password must be at least 8 characters.";
    if (
      form.password_confirmation &&
      form.password !== form.password_confirmation
    )
      errors.password_confirmation = "Passwords do not match.";
    if (form.role_id && !roles.some((role) => String(role.id) === form.role_id))
      errors.role_id = "Select a valid staff role.";
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      return;
    }
    submitLock.current = true;
    setSubmitting(true);
    setFieldErrors({});
    try {
      await api.post("/users", {
        ...form,
        full_name: form.full_name.trim(),
        staff_id: form.staff_id.trim(),
        username: form.username.trim(),
        email,
        phone: form.phone.trim(),
        role_id: Number(form.role_id),
        status: form.status === "1",
      });
      setForm({ ...emptyForm });
      setShowPassword(false);
      setShowConfirm(false);
      await Swal.fire({
        icon: "success",
        title: "Staff account created",
        text: "The new staff account is ready.",
        confirmButtonColor: "#2563eb",
      });
    } catch (error) {
      const responseErrors = error.response?.data?.errors;
      if (responseErrors) {
        const mapped = Object.fromEntries(
          Object.entries(responseErrors).map(([name, messages]) => [
            name,
            Array.isArray(messages) ? messages[0] : messages,
          ]),
        );
        setFieldErrors(mapped);
        await Swal.fire({
          icon: "error",
          title: "Please correct the form",
          text: Object.values(mapped).join(" "),
          confirmButtonColor: "#2563eb",
        });
      } else {
        await Swal.fire({
          icon: "error",
          title: "Staff account was not created",
          text:
            error.response?.data?.message ||
            "Check your Admin session and API connection.",
          confirmButtonColor: "#2563eb",
        });
      }
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  }

  function passwordToggle(shown, setter, label) {
    const Icon = shown ? EyeOff : Eye;
    return (
      <button
        type="button"
        onClick={() => setter((old) => !old)}
        aria-label={`${shown ? "Hide" : "Show"} ${label}`}
        className="flex size-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <Icon size={20} />
      </button>
    );
  }

  return (
    <main
      className="
    flex min-h-dvh w-full
    items-center justify-center
    bg-[#edf3fc]
    font-sans text-slate-900
    p-4 sm:p-6 lg:p-8
  "
    >
      {/* Desktop brand panel */}
      {/* <aside className="relative isolate hidden h-dvh flex-col items-center justify-center overflow-hidden bg-[#041f36] px-8 text-center text-white lg:sticky lg:top-0 lg:flex">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,#0755aa_0%,transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -left-52 -top-72 -z-10 h-137.5 w-165 -rotate-30 rounded-full border-42 border-cyan-500/20"
        />
        <img
          src={logo}
          alt="PTC POS Accessories"
          className="mb-8 w-full max-w-xs object-contain xl:max-w-sm"
        />
        <h2 className="text-3xl font-bold tracking-tight xl:text-4xl">
          Build your team.
        </h2>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300 xl:text-base">
          Create staff accounts and manage access to the PTC Accessories POS
          system.
        </p>
        <div className="mt-8 flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-cyan-200">
          <ShieldCheck size={20} /> Administrator access
        </div>
        <p className="absolute bottom-6 px-4 text-xs text-slate-300">
          PTC Accessories Management
        </p>
      </aside> */}

      <section className="flex min-w-0 items-center justify-center px-4 py-5 sm:px-6 sm:py-8 xl:px-10">
        <div className="w-full max-w-3xl rounded-3xl border border-slate-200/70 bg-white p-5 shadow-[0_12px_45px_rgba(30,64,175,0.10)] sm:p-8 xl:p-9">
          {/* <div className="mx-auto mb-5 w-fit rounded-2xl bg-[#041f36] px-5 py-2 lg:hidden">
            <img
              src={logo}
              alt="PTC POS Accessories"
              className="h-14 w-36 object-contain"
            />
          </div> */}
          <header className="mb-6 flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563eb]">
              <UserRoundPlus size={28} />
            </div>
            <div className="min-w-0">
              <h1 className="text-[26px] font-bold leading-tight tracking-tight text-[#081a42] sm:text-[30px]">
                Register New Staff
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Create a secure staff account for your POS team.
              </p>
            </div>
          </header>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <section>
              <SectionHeading
                number="01"
                title="Staff Information"
                description="Enter personal details and account status."
              />
              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                {fields.map((field) => (
                  <Field
                    key={field.name}
                    {...field}
                    value={form[field.name]}
                    onChange={updateField}
                    error={fieldErrors[field.name]}
                    disabled={submitting}
                  />
                ))}
                <div className="min-w-0">
                  <label htmlFor="status" className={labelClass}>
                    Account Status
                  </label>
                  <div
                    className={`${controlClass} ${borderClass(fieldErrors.status)}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-2.5 shrink-0 rounded-full ${form.status === "1" ? "bg-emerald-500" : "bg-slate-400"}`}
                    />
                    <select
                      id="status"
                      name="status"
                      value={form.status}
                      onChange={updateField}
                      disabled={submitting}
                      aria-invalid={Boolean(fieldErrors.status)}
                      aria-describedby={
                        fieldErrors.status ? "status-error" : undefined
                      }
                      className="h-full min-w-0 flex-1 appearance-none bg-transparent text-base outline-none"
                    >
                      <option value="1">Active</option>
                      <option value="0">Inactive</option>
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none shrink-0 text-slate-500"
                      aria-hidden="true"
                    />
                  </div>
                  <FieldError name="status" error={fieldErrors.status} />
                </div>
              </div>
            </section>

            <fieldset
              disabled={submitting || loadingRoles}
              className="min-w-0 border-t border-slate-200 pt-5"
              aria-describedby={
                fieldErrors.role_id ? "role_id-error" : undefined
              }
            >
              <legend className="sr-only">Assign staff role</legend>
              <SectionHeading
                number="02"
                title="Role & Permissions"
                description="Select the staff member's access level."
              />
              {loadingRoles ? (
                <p
                  role="status"
                  className="flex items-center gap-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-500"
                >
                  <LoaderCircle size={18} className="animate-spin" /> Loading
                  roles...
                </p>
              ) : rolesError ? (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  <p>{rolesError}</p>
                  <button
                    type="button"
                    onClick={() => setRetry((old) => old + 1)}
                    className="mt-2 inline-flex items-center gap-2 rounded-lg px-2 py-1 font-semibold hover:bg-red-100 active:scale-95 focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <RefreshCw size={16} /> Retry
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {roles.map((role) => {
                    const id = String(role.id);
                    const selected = form.role_id === id;
                    const meta = roleMeta[
                      String(role.code || role.name || "")
                        .trim()
                        .toLowerCase()
                    ] || {
                      Icon: ShieldCheck,
                      description: "Assigned staff access",
                    };
                    const Icon = meta.Icon;
                    return (
                      <label
                        key={id}
                        className={`relative flex min-h-24 min-w-0 cursor-pointer flex-col gap-2 rounded-xl border p-3 transition-all focus-within:ring-2 focus-within:ring-blue-500 active:scale-[0.98] ${selected ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"} ${submitting ? "opacity-60" : ""}`}
                      >
                        <input
                          type="radio"
                          name="role_id"
                          value={id}
                          checked={selected}
                          onChange={updateField}
                          required
                          className="absolute right-3 top-3 size-4 accent-blue-600"
                        />
                        <Icon
                          size={23}
                          className={
                            selected ? "text-blue-600" : "text-slate-500"
                          }
                        />
                        <span
                          className={`wrap-break-word pr-3 text-sm font-semibold ${selected ? "text-blue-700" : "text-slate-800"}`}
                        >
                          {role.name}
                        </span>
                        <span className="wrap-break-word text-xs leading-relaxed text-slate-500">
                          {meta.description}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
              <FieldError name="role_id" error={fieldErrors.role_id} />
            </fieldset>

            <section className="border-t border-slate-200 pt-5">
              <SectionHeading
                number="03"
                title="Account Security"
                description="Use a password with at least 8 characters."
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  name="password"
                  label="Password"
                  Icon={LockKeyhole}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={updateField}
                  autoComplete="new-password"
                  minLength={8}
                  disabled={submitting}
                  error={fieldErrors.password}
                  rightElement={passwordToggle(
                    showPassword,
                    setShowPassword,
                    "password",
                  )}
                />
                <Field
                  name="password_confirmation"
                  label="Confirm Password"
                  Icon={LockKeyhole}
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm password"
                  value={form.password_confirmation}
                  onChange={updateField}
                  autoComplete="new-password"
                  disabled={submitting}
                  error={fieldErrors.password_confirmation}
                  rightElement={passwordToggle(
                    showConfirm,
                    setShowConfirm,
                    "confirmation password",
                  )}
                />
              </div>
            </section>

            <button
              type="submit"
              disabled={
                submitting ||
                loadingRoles ||
                !roles.length ||
                Boolean(rolesError)
              }
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-4 text-base font-semibold text-white shadow-sm transition-all enabled:hover:bg-[#1d4ed8] enabled:active:scale-[0.98] enabled:active:bg-blue-800 focus-visible:ring-4 focus-visible:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-50 sm:h-13"
            >
              {submitting ? (
                <LoaderCircle size={21} className="animate-spin" />
              ) : (
                <UserRoundPlus size={21} />
              )}
              {submitting ? "Creating account..." : "Create Staff Account"}
            </button>
            <Link
              to="/users"
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold text-blue-600 transition hover:bg-blue-50 hover:text-blue-800 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <ArrowLeft size={18} /> Back to Users &amp; Roles
            </Link>
          </form>
          <footer className="mt-5 flex items-center justify-center gap-2 border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
            <ShieldCheck size={19} className="shrink-0 text-blue-600" /> Secure
            staff account management.
          </footer>
        </div>
      </section>
    </main>
  );
}
