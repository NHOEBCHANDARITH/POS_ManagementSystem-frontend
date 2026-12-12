const API_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api"
).replace(/\/$/, "");

let accessToken = null;

export function getAccessToken() {
  return accessToken;
}

export function clearAccessToken() {
  accessToken = null;
}

export async function loginStaff(credentials) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },

    body: JSON.stringify(credentials),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(result?.message || "Login failed.");

    error.errors = result?.errors || {};

    throw error;
  }

  const token = result?.data?.token;
  const user = result?.data?.user;

  if (typeof token !== "string" || !token || !user) {
    throw new Error("Invalid authentication response.");
  }

  accessToken = token;

  return {
    success: result.success,
    message: result.message,
    token,
    user,
  };
}
