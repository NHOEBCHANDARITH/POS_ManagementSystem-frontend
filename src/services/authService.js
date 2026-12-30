export const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api").replace(/\/$/, "");

// Get Access Token
export function getAccessToken() {
  return sessionStorage.getItem("token");
}

// Get Login User
export function getCurrentUser() {
  try {
    return JSON.parse(sessionStorage.getItem("user"));
  } catch {
    return null;
  }
}

// Clear Access Token
export function clearAccessToken() {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");
}

// Login Staff
export async function loginStaff(credentials) {
  // Do not leave a previous session active when a new login attempt fails.
  clearAccessToken();

  const response = await fetch(`${API_URL}/login`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },

    body: JSON.stringify(credentials),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success === false) {
    const error = new Error(result?.message || "Login failed.");

    error.errors = result?.errors || {};
    error.status = response.status;

    throw error;
  }

  const token = result?.data?.token;
  const user = result?.data?.user;

  if (typeof token !== "string" || !token || !user) {
    throw new Error("Invalid authentication response.");
  }

  // Save Token and User
  sessionStorage.setItem("token", token);
  sessionStorage.setItem("user", JSON.stringify(user));

  return {
    success: result.success,
    message: result.message,
    token,
    user,
  };
}
