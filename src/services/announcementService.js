// src/services/announcementService.js
import api from "./api";

export const announcementService = {
    list: () => api.get("/announcements").then(r => r.data.data),
    create: (body) => api.post("/announcements", body).then(r => r.data),
    update: (id, body) => api.put(`/announcements/${id}`, body).then(r => r.data),
    markRead: (id) => api.post(`/announcements/${id}/read`).then(r => r.data),
    delete: (id) => api.delete(`/announcements/${id}`).then(r => r.data),
};