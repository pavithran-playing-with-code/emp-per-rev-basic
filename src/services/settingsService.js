// src/services/settingsService.js
import api from "./api";

export const settingsService = {
    getSettings: () => api.get("/settings").then(r => r.data.data),
    updateSettings: (settings) => api.put("/settings", { settings }).then(r => r.data),

    listUsers: () => api.get("/settings/users").then(r => r.data.data),
    createUser: (body) => api.post("/settings/users", body).then(r => r.data),
    updateUser: (id, body) => api.put(`/settings/users/${id}`, body).then(r => r.data),
    deleteUser: (id) => api.delete(`/settings/users/${id}`).then(r => r.data),
    resetPassword: (id) => api.post(`/settings/users/${id}/reset-password`).then(r => r.data),
    unlockUser: (id) => api.post(`/settings/users/${id}/unlock`).then(r => r.data),
};