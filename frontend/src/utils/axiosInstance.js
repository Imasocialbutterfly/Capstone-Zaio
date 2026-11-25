import axios from "axios";
import { API_ROOT } from "./apiConfig";

const instance = axios.create({
  baseURL: API_ROOT,
  headers: { "Content-Type": "application/json" },
  withCredentials: false,
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let isRedirecting = false;

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      if (!isRedirecting && window.location.pathname !== "/") {
        isRedirecting = true;
        window.dispatchEvent(new Event("auth:expired"));
        window.location.replace("/");
      }
    }
    return Promise.reject(error);
  },
);

export default instance;