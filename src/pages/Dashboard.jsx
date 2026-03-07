import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import TopBar from "../components/shared/TopBar";
import { Avatar, Badge, KpiCard } from "../components/shared/UIComponents";
import { REVIEWS_DATA } from "../data/reviews";
import { gapPct } from "../utils/helpers";

const TREND_DATA = [
    { quarter: "Q1 '25", submitted: 6, total: 8 },
    { quarter: "Q2 '25", submitted: 7, total: 9 },
    { quarter: "Q3 '25", submitted: 8, total: 10 },
    { quarter: "Q4 '25", submitted: 9, total: 10 },
    { quarter: "Q1 '26", submitted: 3, total: 10 },
];
const SCORE_DIST = [
    { name: "Excellent (>85)", value: 2, color: "#10B981" },
    { name: "Good (75-85)", value: 4, color: "#3B82F6" },
    { name: "Fair (65-75)", value: 1, color: "#F59E0B" },
    { name: "Pending", value: 3, color: "#E2E8F0" },
];

const Dashboard = ({ employees, setPage, topBarProps }) => {
    const pending = REVIEWS_DATA.filter(r => ["Pending", "Email Sent", "In Progress"].includes(r.status)).length;
    const leaking = employees.filter(e => gapPct(e) > 0).length;
    const [localRv, setLocalRv] = useState(REVIEWS_DATA);
    const [toast, setToast] = useState("");
    const showToast = (msg, color) => { setToast({ msg, color: color || "#0D1B2A" }); setTimeout(() => setToast(""), 2800); };
    const doApprove = (r) => { setLocalRv(p => p.map(x => x.id === r.id ? { ...x, status: "Approved" } : x)); showToast(r.employee + " review approved", "#10B981"); };
    const doReactivate = (r) => { setLocalRv(p => p.map(x => x.id === r.id ? { ...x, status: "Email Sent" } : x)); showToast("Reactivated — re-sent to " + r.stakeholder, "#EF4444"); };
    const doRemind = (r) => { showToast("Reminder sent to " + r.stakeholder, "#6366F1"); };
    return (
        <div className="fade-in">
            <TopBar title="Dashboard" subtitle="Q1 2026 · Review cycle in progress" {...topBarProps} />
            <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                <KpiCard label="Active Clients" value={4} sub="1 onboarding" icon="🏢" color="#3B82F6" delay={0} />
                <KpiCard label="Total Resources" value={11} sub="8 active · 3 new" icon="👥" color="#10B981" delay={60} />
                <KpiCard label="Reviews Pending" value={pending} sub="1 overdue" icon="⏳" color="#F59E0B" delay={120} />
                <KpiCard label="Billing Leakage" value={leaking} sub="under-allocated" icon="⚠️" color="#EF4444" delay={180} />
            </div>

            {leaking > 0 && (
                <div style={{
                    background: "#FEF2F2", border: "2px solid #FECACA", borderRadius: 12, padding: "13px 18px",
                    marginBottom: 20, display: "flex", alignItems: "center", gap: 12
                }}>
                    <span style={{ fontSize: 20 }}>&#9888;</span>
                    <span style={{ fontSize: 13, color: "#991B1B", fontWeight: 500 }}>
                        <strong>{leaking} employees</strong> have unallocated capacity — potential billing leakage.
                    </span>
                    <button className="btn-primary" style={{ background: "#EF4444", fontSize: 12, marginLeft: "auto" }}
                        onClick={() => setPage("resources")}>Fix Now</button>
                </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16, marginBottom: 24 }}>
                <div className="card" style={{ padding: "22px 24px" }}>
                    <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 15, color: "#0D1B2A", marginBottom: 20 }}>Review Completion Trend</div>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={TREND_DATA} barSize={28}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                            <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ background: "#0D1B2A", border: "none", borderRadius: 8, color: "#fff", fontSize: 12 }} />
                            <Bar dataKey="submitted" name="Submitted" fill="#E8520A" radius={[5, 5, 0, 0]} />
                            <Bar dataKey="total" name="Total" fill="#E2E8F0" radius={[5, 5, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="card" style={{ padding: "22px 24px" }}>
                    <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 15, color: "#0D1B2A", marginBottom: 4 }}>Score Distribution</div>
                    <div style={{ fontSize: 12, color: "#64748B", marginBottom: 16 }}>Q1 2026</div>
                    <ResponsiveContainer width="100%" height={150}>
                        <PieChart>
                            <Pie data={SCORE_DIST} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                                {SCORE_DIST.map((d, i) => <Cell key={i} fill={d.color} />)}
                            </Pie>
                            <Tooltip contentStyle={{ background: "#0D1B2A", border: "none", borderRadius: 8, color: "#fff", fontSize: 12 }} />
                        </PieChart>
                    </ResponsiveContainer>
                    {SCORE_DIST.map((d, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, marginBottom: 4 }}>
                            <span style={{ width: 10, height: 10, borderRadius: 3, background: d.color, flexShrink: 0 }} />
                            <span style={{ color: "#64748B", flex: 1 }}>{d.name}</span>
                            <span style={{ fontWeight: 700, color: "#0D1B2A" }}>{d.value}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="card" style={{ padding: "22px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                    <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 15, color: "#0D1B2A" }}>Q1 2026 — Review Status</div>
                    <button className="btn-ghost" style={{ fontSize: 12 }} onClick={() => setPage("reviews")}>View All →</button>
                </div>
                <table>
                    <thead><tr><th>Employee</th><th>Client</th><th>Stakeholder</th><th>Status</th><th>Submitted</th><th>Action</th></tr></thead>
                    <tbody>
                        {localRv.slice(0, 6).map(r => (
                            <tr key={r.id}>
                                <td>
                                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                        <Avatar name={r.employee} size={30} />
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: 13 }}>{r.employee}</div>
                                            <div style={{ fontSize: 11, color: "#94A3B8" }}>{r.empId}</div>
                                        </div>
                                    </div>
                                </td>
                                <td><span style={{ fontSize: 13, color: "#475569" }}>{r.client.split(" ")[0]}</span></td>
                                <td><span style={{ fontSize: 13, color: "#475569" }}>{r.stakeholder}</span></td>
                                <td><Badge status={r.status} /></td>
                                <td style={{ fontSize: 12, color: "#94A3B8" }}>{r.submittedAt || "—"}</td>
                                <td>
                                    {["Pending", "Email Sent"].includes(r.status) && <button className="btn-ghost" style={{ fontSize: 12, color: "#E8520A" }} onClick={() => doRemind(r)}>Remind</button>}
                                    {r.status === "Submitted" && <button className="btn-ghost" style={{ fontSize: 12, color: "#10B981" }} onClick={() => doApprove(r)}>Approve</button>}
                                    {r.status === "Overdue" && <button className="btn-ghost" style={{ fontSize: 12, color: "#EF4444" }} onClick={() => doReactivate(r)}>Reactivate</button>}
                                    {r.status === "Approved" && <button className="btn-ghost" style={{ fontSize: 12 }} onClick={() => setPage("reviews")}>View →</button>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {toast && (
                <div className="pop" style={{
                    position: "fixed", bottom: 24, right: 24, background: toast.color, color: "#fff",
                    padding: "12px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600, boxShadow: "0 8px 24px rgba(0,0,0,.25)", zIndex: 999, display: "flex", alignItems: "center", gap: 8
                }}>
                    ✓ {toast.msg}
                </div>
            )}
        </div>
    );
};

export default Dashboard;