import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5002/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("okr-token");
  if (token) {
    config.headers!["x-app-token"] = token;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const isLogin = error.config?.url?.includes("/auth/login");
      const isDev = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
      if (!isLogin && !isDev) {
        localStorage.removeItem("okr-token");
        window.location.reload();
      }
    }
    return Promise.reject(error);
  }
);

export default api;
