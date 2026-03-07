// src/services/cycleService.js
import api from "./api";

export const cycleService = {
    list: () => api.get("/cycles").then(r => r.data.data),
    get: (id) => api.get(`/cycles/${id}`).then(r => r.data.data),
    create: (body) => api.post("/cycles", body).then(r => r.data),
    update: (id, body) => api.put(`/cycles/${id}`, body).then(r => r.data),
    activate: (id) => api.post(`/cycles/${id}/activate`).then(r => r.data),
    close: (id) => api.post(`/cycles/${id}/close`).then(r => r.data),
    setReminders: (id, dates) => api.put(`/cycles/${id}/reminders`, { reminder_dates: dates }).then(r => r.data),
};