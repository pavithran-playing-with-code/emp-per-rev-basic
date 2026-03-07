// src/services/allocationService.js
import api from "./api";

export const allocationService = {
    list: () => api.get("/allocations").then(r => r.data.data),
    leakage: () => api.get("/allocations/leakage").then(r => r.data.data),
    create: (body) => api.post("/allocations", body).then(r => r.data),
    update: (id, body) => api.put(`/allocations/${id}`, body).then(r => r.data),
    remove: (id) => api.delete(`/allocations/${id}`).then(r => r.data),
};