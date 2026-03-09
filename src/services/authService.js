// src/services/authService.js
import api from "./api";

const USER_KEY = "epr_user";
const TOKEN_KEY = "epr_token";

export async function login(email, password) {
    const res = await api.post("/auth/login", { email, password });
    const { token, user } = res.data;
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return { success: true, user };
}

export async function logout() {
    try {
        await api.post("/auth/logout");
    } catch (_) {
        // ignore server errors on logout
    } finally {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
    }
}

export function getCurrentUser() {
    try {
        const raw = localStorage.getItem(USER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}
