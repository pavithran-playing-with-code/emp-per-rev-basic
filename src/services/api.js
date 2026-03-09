// src/services/api.js
import axios from "axios";

const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
    withCredentials: true,
});

// Attach JWT token from localStorage to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("epr_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// On 401, clear session and redirect to login
api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem("epr_token");
            localStorage.removeItem("epr_user");
            window.location.href = "/login";
        }
        return Promise.reject(err);
    }
);

export default api;
