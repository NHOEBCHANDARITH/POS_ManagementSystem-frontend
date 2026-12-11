import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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

function Register() {
  const [form, setForm] = useState(emptyForm);
  const [roles, setRoles] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    api
      .get("/users/roles")
      .then(({ data }) => {
        if (active) setRoles(data.data ?? []);
      })
      .catch((error) => {
        if (!active) return;
        const message =
          error.response?.data?.message ||
          "Unable to load staff roles. Sign in with an Admin account and try again.";
        Swal.fire({ icon: "error", title: "Could not load roles", text: message });
      })
      .finally(() => {
        if (active) setLoadingRoles(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const errors = {};
    for (const field of [
      "full_name",
      "staff_id",
      "username",
      "email",
      "role_id",
      "password",
      "password_confirmation",
    ]) {
      if (!String(form[field]).trim()) errors[field] = "This field is required.";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Enter a valid email address.";
    }
    if (form.password && form.password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }
    if (
      form.password &&
      form.password_confirmation &&
      form.password !== form.password_confirmation
    ) {
      errors.password_confirmation = "Passwords do not match.";
    }
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      await Swal.fire({
        icon: "error",
        title: "Check the form",
        text: "Complete the required fields and correct the highlighted values.",
      });
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    try {
      await api.post("/users", {
        ...form,
        role_id: Number(form.role_id),
        status: form.status === "1",
      });
      setForm(emptyForm);
      await Swal.fire({
        icon: "success",
        title: "Staff account created",
        text: "The new staff account is ready.",
      });
    } catch (error) {
      const responseErrors = error.response?.data?.errors;
      if (responseErrors) {
        const mappedErrors = Object.fromEntries(
          Object.entries(responseErrors).map(([field, messages]) => [
            field,
            Array.isArray(messages) ? messages[0] : messages,
          ]),
        );
        setFieldErrors(mappedErrors);
        await Swal.fire({
          icon: "error",
          title: "Please correct the form",
          text: Object.values(mappedErrors).join(" "),
        });
      } else {
        await Swal.fire({
          icon: "error",
          title: "Staff account was not created",
          text:
            error.response?.data?.message ||
            "The request failed. Check your Admin session and try again.",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-2xl bg-blue-100 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

  const renderFieldError = (field) =>
    fieldErrors[field] ? (
      <p className="mt-1 text-sm text-red-600" role="alert">
        {fieldErrors[field]}
      </p>
    ) : null;

  return (
    <main className="min-h-screen bg-blue-50 py-10 sm:py-16">
      <section className="mx-auto w-11/12 max-w-3xl rounded-2xl bg-white p-5 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500 sm:text-sm">
          <span>STATION SECURITY POLICY V4.8</span>
          <span className="rounded-full bg-blue-50 px-3 py-1">Admin staff setup</span>
        </div>

        <h1 className="mt-5 text-2xl font-bold">Register New Staff</h1>
        <p className="mt-1 text-sm text-gray-500">
          Create a POS operator or manager account.
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-medium" htmlFor="full_name">Full Name</label>
              <input className={inputClass} id="full_name" name="full_name" value={form.full_name} onChange={updateField} autoComplete="name" required />
              {renderFieldError("full_name")}
            </div>
            <div>
              <label className="mb-1 block font-medium" htmlFor="staff_id">Staff ID</label>
              <input className={inputClass} id="staff_id" name="staff_id" value={form.staff_id} onChange={updateField} required maxLength={30} />
              {renderFieldError("staff_id")}
            </div>
            <div>
              <label className="mb-1 block font-medium" htmlFor="username">Username</label>
              <input className={inputClass} id="username" name="username" value={form.username} onChange={updateField} autoComplete="username" required maxLength={100} />
              {renderFieldError("username")}
            </div>
            <div>
              <label className="mb-1 block font-medium" htmlFor="email">Email</label>
              <input className={inputClass} id="email" name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" required maxLength={150} />
              {renderFieldError("email")}
            </div>
            <div>
              <label className="mb-1 block font-medium" htmlFor="phone">Phone <span className="text-gray-500">(optional)</span></label>
              <input className={inputClass} id="phone" name="phone" type="tel" value={form.phone} onChange={updateField} autoComplete="tel" maxLength={30} />
              {renderFieldError("phone")}
            </div>
            <div>
              <label className="mb-1 block font-medium" htmlFor="role_id">Role</label>
              <select className={inputClass} id="role_id" name="role_id" value={form.role_id} onChange={updateField} required disabled={loadingRoles || roles.length === 0}>
                <option value="">{loadingRoles ? "Loading roles…" : "Select a role"}</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>{role.name}</option>
                ))}
              </select>
              {renderFieldError("role_id")}
            </div>
            <div>
              <label className="mb-1 block font-medium" htmlFor="status">Account Status</label>
              <select className={inputClass} id="status" name="status" value={form.status} onChange={updateField}>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
              {renderFieldError("status")}
            </div>
            <div>
              <label className="mb-1 block font-medium" htmlFor="password">Password</label>
              <input className={inputClass} id="password" name="password" type="password" value={form.password} onChange={updateField} autoComplete="new-password" required minLength={8} />
              {renderFieldError("password")}
            </div>
            <div>
              <label className="mb-1 block font-medium" htmlFor="password_confirmation">Confirm Password</label>
              <input className={inputClass} id="password_confirmation" name="password_confirmation" type="password" value={form.password_confirmation} onChange={updateField} autoComplete="new-password" required />
              {renderFieldError("password_confirmation")}
            </div>
          </div>

          <button
            className="w-full rounded-2xl bg-blue-700 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={submitting || loadingRoles || roles.length === 0}
          >
            {submitting ? "Creating account…" : "Create Staff Account"}
          </button>
          <Link className="block rounded-2xl bg-blue-50 py-3 text-center" to="/login">
            Back to Staff Login
          </Link>
        </form>
      </section>
    </main>
  );
}

export default Register;
