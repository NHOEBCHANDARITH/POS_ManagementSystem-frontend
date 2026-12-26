const KEY = "ptc-pos.activity.v1";
const EVENT = "pos-activity-change";
const fields = ["id", "user", "role", "module", "action", "details", "status", "timestamp"];
function read() {
  const data = JSON.parse(localStorage.getItem(KEY) ?? "[]");
  if (
    !Array.isArray(data) ||
    data.some(
      (r) =>
        !r ||
        fields.some((k) => typeof r[k] !== "string") ||
        !Number.isFinite(Date.parse(r.timestamp)) ||
        !["Success", "Failed"].includes(r.status)
    )
  )
    throw Error("Invalid log data");
  return data;
}
// Call after a POS operation. Never pass passwords, tokens or payment credentials.
export function logActivity({ user, role = "", module, action, details = "", status = "Success" }) {
  try {
    if (
      ![user, module, action].every((s) => typeof s === "string" && s.trim()) ||
      typeof role !== "string" ||
      typeof details !== "string" ||
      !["Success", "Failed"].includes(status)
    )
      return false;
    const row = {
      id: crypto.randomUUID?.() ?? Date.now() + "-" + Math.random().toString(36).slice(2),
      user,
      role,
      module,
      action,
      details,
      status,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(KEY, JSON.stringify([row, ...read()].slice(0, 1000)));
    window.dispatchEvent(new Event(EVENT));
    return true;
  } catch {
    return false;
  }
}
export function loadActivity() {
  try {
    return read();
  } catch {
    return null;
  }
}
