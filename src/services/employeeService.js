// src/services/employeeService.js
import api from "./api";

export const employeeService = {
    list: (params = {}) => api.get("/employees", { params }).then(r => r.data),
    get: (id) => api.get(`/employees/${id}`).then(r => r.data.data),
    create: (body) => api.post("/employees", body).then(r => r.data),
    update: (id, body) => api.put(`/employees/${id}`, body).then(r => r.data),
    deactivate: (id) => api.delete(`/employees/${id}`).then(r => r.data),

    // Bulk Excel import — body must be FormData with file field = "file"
    bulkImport: (formData) =>
        api.post("/employees/import", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }).then(r => r.data),

    // Resume
    uploadResume: (id, formData) =>
        api.post(`/employees/${id}/resume`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        }).then(r => r.data),

    downloadResumeUrl: (id) => `${api.defaults.baseURL}/employees/${id}/resume`,
};