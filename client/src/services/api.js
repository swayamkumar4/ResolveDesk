import axios from "axios";
import { getToken, removeToken } from "../utils/auth.js";

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_BASE_URL ||
        "http://localhost:5000/api",

    timeout: 15000,

    headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
    }
});

api.interceptors.request.use(
    (config) => {
        const token = getToken();

        if (token && config.url !== "/auth/login") {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,

    (error) => {
        const status = error.response?.status;

        if (error.response) {
            error.userMessage =
                error.response.data?.message ||
                error.response.data?.error?.message ||
                `Request failed with status ${status}`;
        } else if (
            error.code === "ECONNABORTED" ||
            error.code === "ETIMEDOUT"
        ) {
            error.userMessage =
                "Request timed out. Please try again.";
        } else if (error.request) {
            error.userMessage =
                "Unable to connect to the server. Please try again.";
        } else {
            error.userMessage =
                error.message || "Something went wrong.";
        }

        const token = getToken();

        const sentAuthorization =
            error.config?.headers?.Authorization;

        if (
            status === 401 &&
            error.config?.url !== "/auth/login" &&
            token &&
            sentAuthorization === `Bearer ${token}`
        ) {
            removeToken();
        }

        return Promise.reject(error);
    }
);

export default api;