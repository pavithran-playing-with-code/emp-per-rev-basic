// src/services/clientService.js
import api from "./api";

export const clientService = {
    list: () => api.get("/clients").then(r => r.data.data),
    get: (id) => api.get(`/clients/${id}`).then(r => r.data.data),
    create: (body) => api.post("/clients", body).then(r => r.data),
    update: (id, body) => api.put(`/clients/${id}`, body).then(r => r.data),
    deactivate: (id) => api.delete(`/clients/${id}`).then(r => r.data),
    addDomain: (id, domain) => api.post(`/clients/${id}/domains`, { domain }).then(r => r.data),
    removeDomain: (id, domId) => api.delete(`/clients/${id}/domains/${domId}`).then(r => r.data),
};