import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = "An unexpected network error occurred";

    if (error.response) {
      message =
        error.response.data?.message ||
        error.response.data?.error?.message ||
        `Request failed with status ${error.response.status}`;
    } else if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      message = "The request timed out. Please try again.";
    } else if (error.request) {
      message = "Unable to reach the server. Please check your connection.";
    }

    error.userMessage = message;
    return Promise.reject(error);
  },
);

export default api;
