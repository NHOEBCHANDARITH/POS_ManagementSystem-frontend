import axios from "axios";
import { API_URL, clearAccessToken, getAccessToken } from "./authService";

const api = axios.create({
  baseURL: API_URL,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },

  timeout: 15000,
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      clearAccessToken();
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("auth:unauthorized"));
      }
    }

    if (error.response?.status === 403) {
      console.error("Permission denied.");
    }

    return Promise.reject(error);
  }
);

export default api;
