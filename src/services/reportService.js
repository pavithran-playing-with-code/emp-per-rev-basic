// src/services/reportService.js
import api from "./api";

export const reportService = {
    dashboardSummary: () => api.get("/reports/dashboard-summary").then(r => r.data.data),
    hikeHistory: (employee_id) => api.get("/reports/hike-history", { params: { employee_id } }).then(r => r.data.data),
    clientPerformance: (cycle_id) => api.get("/reports/client-performance", { params: { cycle_id } }).then(r => r.data.data),

    // Export — returns a Blob for download
    export: async (type, cycle_id) => {
        const response = await api.get("/reports/export", {
            params: { type, cycle_id },
            responseType: "blob",
        });
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        const date = new Date().toISOString().slice(0, 10);
        link.href = url;
        link.setAttribute("download", `Dolluz_${type}_${date}.xlsx`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
    },
};