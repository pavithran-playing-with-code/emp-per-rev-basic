export const totalPct = (e) => e.allocations.reduce((s, a) => s + a.pct, 0);
export const gapPct = (e) => 100 - totalPct(e);
export const uid = () => Math.random().toString(36).slice(2, 8);

export const STATUS_CFG = {
    Approved: { bg: "#D1FAE5", tc: "#065F46", dot: "#10B981" },
    Submitted: { bg: "#DBEAFE", tc: "#1E40AF", dot: "#3B82F6" },
    "In Progress": { bg: "#FEF3C7", tc: "#92400E", dot: "#F59E0B" },
    "Email Sent": { bg: "#E0E7FF", tc: "#3730A3", dot: "#6366F1" },
    Pending: { bg: "#F1F5F9", tc: "#475569", dot: "#94A3B8" },
    Overdue: { bg: "#FEE2E2", tc: "#991B1B", dot: "#EF4444" },
    active: { bg: "#D1FAE5", tc: "#065F46", dot: "#10B981" },
    Active: { bg: "#D1FAE5", tc: "#065F46", dot: "#10B981" },
    onboarding: { bg: "#FEF3C7", tc: "#92400E", dot: "#F59E0B" },
    Scheduled: { bg: "#F1F5F9", tc: "#475569", dot: "#94A3B8" },
    inactive: { bg: "#F1F5F9", tc: "#475569", dot: "#94A3B8" },
    Closed: { bg: "#F1F5F9", tc: "#475569", dot: "#94A3B8" },
    Draft: { bg: "#F1F5F9", tc: "#64748B", dot: "#CBD5E1" },
    Locked: { bg: "#EDE9FE", tc: "#5B21B6", dot: "#8B5CF6" },
};

export const NOTIF_CFG = {
    overdue: { bg: "#FEF2F2", border: "#FECACA", dot: "#EF4444", icon: "🔴" },
    leakage: { bg: "#FFF7ED", border: "#FED7AA", dot: "#F59E0B", icon: "⚠️" },
    deadline: { bg: "#EFF6FF", border: "#BFDBFE", dot: "#3B82F6", icon: "📅" },
    submitted: { bg: "#F0FDF4", border: "#BBF7D0", dot: "#10B981", icon: "✅" },
    pending: { bg: "#F8FAFC", border: "#E2E8F0", dot: "#94A3B8", icon: "🕐" },
    info: { bg: "#F5F3FF", border: "#DDD6FE", dot: "#8B5CF6", icon: "ℹ️" },
};