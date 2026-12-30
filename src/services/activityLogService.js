const STORAGE_KEY = "ptc-pos.activity.v1";
export const ACTIVITY_LOG_EVENT = "pos-activity-change";

const fields = ["id", "user", "role", "module", "action", "details", "status", "timestamp"];

function read() {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  if (
    !Array.isArray(data) ||
    data.some((row) =>
      !row ||
      fields.some((key) => typeof row[key] !== "string") ||
      !Number.isFinite(Date.parse(row.timestamp)) ||
      !["Success", "Failed"].includes(row.status),
    )
  ) throw Error("Invalid log data");
  return data;
}

export function loadActivityLogs() {
  try {
    return read();
  } catch {
    return null;
  }
}

// Call after a POS operation. Never pass passwords, tokens or payment credentials.
export function logActivity({ user, role = "", module, action, details = "", status = "Success" }) {
  try {
    if (
      ![user, module, action].every((value) => typeof value === "string" && value.trim()) ||
      typeof role !== "string" ||
      typeof details !== "string" ||
      !["Success", "Failed"].includes(status)
    ) return false;

    const row = {
      id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      user,
      role,
      module,
      action,
      details,
      status,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify([row, ...read()].slice(0, 1000)));
    window.dispatchEvent(new Event(ACTIVITY_LOG_EVENT));
    return true;
  } catch {
    return false;
  }
}
