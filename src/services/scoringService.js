// src/services/scoringService.js
import api from "./api";

export const scoringService = {
    list: (cycle_id) => api.get("/scoring", { params: { cycle_id } }).then(r => r.data.data),
    computeScore: (review_id) => api.post(`/scoring/${review_id}/compute`).then(r => r.data),
    approveHike: (review_id, pct) => api.put(`/scoring/${review_id}/approve-hike`, { final_approved_pct: pct }).then(r => r.data),
    lockScore: (review_id, lock) => api.put(`/scoring/${review_id}/lock`, { lock }).then(r => r.data),
    listCompetencies: () => api.get("/scoring/competencies").then(r => r.data.data),
    updateCompetency: (id, body) => api.put(`/scoring/competencies/${id}`, body).then(r => r.data),
    getCycleCompetencies: (cycle_id) => api.get(`/scoring/cycle/${cycle_id}/competencies`).then(r => r.data.data),
    setCycleCompetencies: (cycle_id, weights) => api.put(`/scoring/cycle/${cycle_id}/competencies`, { competencies: weights }).then(r => r.data),
};