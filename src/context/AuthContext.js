// src/context/AuthContext.js
// Wraps the app so any component can access currentUser, login, logout.
// Usage: const { user, login, logout } = useAuth();

import { createContext, useContext, useState, useCallback } from "react";
import { login as apiLogin, logout as apiLogout, getCurrentUser } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => getCurrentUser());

    const login = useCallback(async (email, password) => {
        const data = await apiLogin(email, password);
        if (data.success) setUser(data.user);
        return data;
    }, []);

    const logout = useCallback(async () => {
        await apiLogout();
        setUser(null);
    }, []);

    const refreshUser = useCallback((updatedUser) => {
        const merged = { ...user, ...updatedUser };
        localStorage.setItem("epr_user", JSON.stringify(merged));
        setUser(merged);
    }, [user]);

    return (
        <AuthContext.Provider value={{ user, login, logout, refreshUser, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
    return ctx;
}