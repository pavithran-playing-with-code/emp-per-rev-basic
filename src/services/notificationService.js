// src/services/notificationService.js
import api from "./api";

export const notificationService = {
    list: (unread_only = false) => api.get("/notifications", { params: { unread_only } }).then(r => r.data),
    markRead: (id) => api.patch(`/notifications/${id}/read`).then(r => r.data),
    markAllRead: () => api.patch("/notifications/all/read").then(r => r.data),
};