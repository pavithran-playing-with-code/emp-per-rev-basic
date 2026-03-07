import { useState } from "react";
import TopBar from "../components/shared/TopBar";
import { Avatar, Badge } from "../components/shared/UIComponents";
import { ALL_REVIEWS } from "../data/reviews";

// ─── Review Management ────────────────────────────────────────────────────────

const Reviews = ({ topBarProps }) => {
    const allQuarters = [...new Set(ALL_REVIEWS.map(r => r.quarter))];
    const years = [...new Set(allQuarters.map(q => q.split(" ")[1]))].sort().reverse();
    const [selYear, setSelYear] = useState("2026");
    const [selQ, setSelQ] = useState("Q1 2026");
    const [statusFilt, setStatusFilt] = useState("All");
    const [search, setSearch] = useState("");
    const [localData, setLocalData] = useState(ALL_REVIEWS);
    const [toast, setToast] = useState("");
    const [viewRec, setViewRec] = useState(null);
    const showToast = (msg, color) => { setToast({ msg, color: color || "#0D1B2A" }); setTimeout(() => setToast(""), 2800); };

    const yearQuarters = allQuarters.filter(q => q.endsWith(selYear)).sort((a, b) => {
        const ord = { "Q1": 1, "Q2": 2, "Q3": 3, "Q4": 4 };
        return ord[a.split(" ")[0]] - ord[b.split(" ")[0]];
    });

    const handleYearChange = (y) => {
        setSelYear(y); setStatusFilt("All"); setSearch("");
        const qs = allQuarters.filter(q => q.endsWith(y)).sort((a, b) => {
            const ord = { "Q1": 1, "Q2": 2, "Q3": 3, "Q4": 4 };
            return ord[b.split(" ")[0]] - ord[a.split(" ")[0]];
        });
        if (qs.length > 0) setSelQ(qs[0]);
    };
    const handleQChange = (q) => { setSelQ(q); setStatusFilt("All"); setSearch(""); };

    const isClosed = selQ !== "Q1 2026";
    const isActiveCycle = selQ === "Q1 2026";

    const mutate = (id, patch) => setLocalData(p => p.map(r => r.id === id ? { ...r, ...patch } : r));

    const doApprove = (r) => { mutate(r.id, { status: "Approved" }); showToast(r.employee + " review approved", "#10B981"); };
    const doReactivate = (r) => { mutate(r.id, { status: "Email Sent" }); showToast("Reactivated — email re-sent to " + r.stakeholder, "#E8520A"); };
    const doRemind = (r) => { showToast("Reminder sent to " + r.stakeholder, "#6366F1"); };
    const doRemindAll = () => {
        const pending = localData.filter(r => r.quarter === selQ && ["Pending", "Email Sent"].includes(r.status));
        showToast("Bulk reminder sent to " + pending.length + " stakeholders", "#6366F1");
    };
    const doExport = (format, label) => { showToast(label + " export ready — " + format + " download would begin in production", "#475569"); };

    const qRecords = localData.filter(r => r.quarter === selQ);
    const statuses = ["All", "Pending", "Email Sent", "In Progress", "Submitted", "Approved", "Overdue"];
    const counts = {};
    statuses.forEach(s => { counts[s] = s === "All" ? qRecords.length : qRecords.filter(r => r.status === s).length; });

    const filtered = qRecords
        .filter(r => statusFilt === "All" || r.status === statusFilt)
        .filter(r => !search || r.employee.toLowerCase().includes(search.toLowerCase()) ||
            r.client.toLowerCase().includes(search.toLowerCase()) ||
            r.stakeholder.toLowerCase().includes(search.toLowerCase()));

    const total = qRecords.length;
    const submitted = qRecords.filter(r => ["Submitted", "Approved"].includes(r.status)).length;
    const approved = qRecords.filter(r => r.status === "Approved").length;
    const overdue = qRecords.filter(r => r.status === "Overdue").length;
    const completion = total > 0 ? Math.round((submitted / total) * 100) : 0;

    return (
        <div className="fade-in">
            <TopBar title="Review Management" subtitle="Track, trigger and manage EPR reviews across all quarters" {...topBarProps} />

            {/* ── Year + Quarter selectors ── */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B", marginRight: 4 }}>Year:</span>
                {years.map(y => (
                    <button key={y} className={`tab${selYear === y ? " active" : ""}`} onClick={() => handleYearChange(y)}>{y}</button>
                ))}
                <div style={{ width: 1, height: 20, background: "#E2E8F0", margin: "0 6px" }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B", marginRight: 4 }}>Quarter:</span>
                {yearQuarters.map(q => (
                    <button key={q} onClick={() => handleQChange(q)}
                        style={{
                            padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", border: "1.5px solid",
                            borderColor: selQ === q ? "#E8520A" : "#E2E8F0",
                            background: selQ === q ? "#FFF5F0" : "#fff",
                            color: selQ === q ? "#E8520A" : "#475569"
                        }}>
                        {q.split(" ")[0]}
                        {q === "Q1 2026" && <span style={{ marginLeft: 5, fontSize: 9, background: "#10B981", color: "#fff", padding: "1px 5px", borderRadius: 100, fontWeight: 700 }}>LIVE</span>}
                    </button>
                ))}
                {isClosed && (
                    <span style={{ marginLeft: 8, fontSize: 11, color: "#64748B", background: "#F1F5F9", border: "1px solid #E2E8F0", padding: "3px 10px", borderRadius: 100 }}>
                        📁 Closed · Read-only
                    </span>
                )}
            </div>

            {/* ── Stats bar ── */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10, marginBottom: 18 }}>
                {[
                    { label: "Total Reviews", value: total, color: "#0D1B2A", bg: "#F8FAFC" },
                    { label: "Submitted", value: submitted, color: "#3B82F6", bg: "#EFF6FF" },
                    { label: "Approved", value: approved, color: "#10B981", bg: "#F0FDF4" },
                    { label: "Overdue", value: overdue, color: "#EF4444", bg: "#FEF2F2" },
                    { label: "Completion", value: `${completion}%`, color: "#E8520A", bg: "#FFF5F0" },
                ].map(s => (
                    <div key={s.label} style={{ background: s.bg, borderRadius: 10, padding: "12px 16px", border: "1px solid #F1F5F9" }}>
                        <div style={{ fontSize: 11, color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>{s.label}</div>
                        <div style={{ fontFamily: "'Sora',sans-serif", fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                    </div>
                ))}
            </div>

            {/* ── Status filter tabs ── */}
            <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
                {statuses.map(s => (
                    <button key={s} className={`tab${statusFilt === s ? " active" : ""}`} onClick={() => setStatusFilt(s)}>
                        {s}
                        <span style={{ marginLeft: 5, fontSize: 10, fontWeight: 700, background: statusFilt === s ? "rgba(255,255,255,.25)" : "#F1F5F9", color: statusFilt === s ? "#fff" : "#64748B", padding: "1px 6px", borderRadius: 100 }}>{counts[s]}</span>
                    </button>
                ))}
            </div>

            <div className="card">
                <div style={{ padding: "14px 20px", borderBottom: "1px solid #F1F5F9", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                    <input value={search} onChange={e => setSearch(e.target.value)}
                        placeholder="Search employee, client, stakeholder…" style={{ maxWidth: 280, flex: 1 }} />
                    {isActiveCycle && (
                        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                            <button className="btn-secondary" style={{ fontSize: 12 }} onClick={doRemindAll}>📧 Send All Reminders</button>
                            <button className="btn-primary" style={{ fontSize: 12 }} onClick={() => topBarProps && topBarProps.onNewCycle && topBarProps.onNewCycle()}>+ New Cycle</button>
                        </div>
                    )}
                    {isClosed && (
                        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                            <button className="btn-ghost" style={{ fontSize: 12 }} onClick={() => doExport("PDF", selQ)}>📥 Export PDF</button>
                            <button className="btn-ghost" style={{ fontSize: 12 }} onClick={() => doExport("Excel", selQ)}>📊 Export Excel</button>
                        </div>
                    )}
                </div>

                {filtered.length === 0 ? (
                    <div style={{ padding: "48px 24px", textAlign: "center", color: "#94A3B8", fontSize: 13 }}>
                        No reviews match your filters for {selQ}.
                    </div>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ minWidth: isClosed ? 860 : 800 }}>
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Client</th>
                                    <th>Stakeholder</th>
                                    <th>Status</th>
                                    <th>Submitted</th>
                                    {isClosed && <th>Hike Given</th>}
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(r => (
                                    <tr key={r.id}>
                                        <td>
                                            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                                                <Avatar name={r.employee} size={30} />
                                                <div>
                                                    <div style={{ fontWeight: 600, fontSize: 13 }}>{r.employee}</div>
                                                    <div style={{ fontSize: 11, color: "#94A3B8" }}>{r.empId}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ fontSize: 13, color: "#475569", fontWeight: 500 }}>{r.client.split(" ")[0]}</div>
                                            <div style={{ fontSize: 10, color: "#94A3B8" }}>{r.client}</div>
                                        </td>
                                        <td style={{ fontSize: 12, color: "#64748B" }}>{r.stakeholder}</td>
                                        <td><Badge status={r.status} /></td>
                                        <td style={{ fontSize: 12, color: r.submittedAt ? "#475569" : "#94A3B8", fontFamily: "'JetBrains Mono',monospace" }}>
                                            {r.submittedAt || "—"}
                                        </td>
                                        {isClosed && (
                                            <td>
                                                {r.hikeGiven
                                                    ? <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, color: "#10B981", fontSize: 13 }}>{r.hikeGiven}%</span>
                                                    : <span style={{ color: "#94A3B8", fontSize: 12 }}>—</span>}
                                            </td>
                                        )}
                                        <td>
                                            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                                                {!isClosed && r.status === "Overdue" && <button className="btn-primary" style={{ fontSize: 11, padding: "5px 10px", background: "#EF4444" }} onClick={() => doReactivate(r)}>Reactivate</button>}
                                                {!isClosed && r.status === "Submitted" && <button className="btn-primary" style={{ fontSize: 11, padding: "5px 10px", background: "#10B981" }} onClick={() => doApprove(r)}>Approve</button>}
                                                {!isClosed && ["Pending", "Email Sent"].includes(r.status) && <button className="btn-ghost" style={{ fontSize: 11, color: "#6366F1" }} onClick={() => doRemind(r)}>Remind</button>}
                                                <button className="btn-ghost" style={{ fontSize: 11 }} onClick={() => setViewRec(r)}>View</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* ── View Record Modal ── */}
            {viewRec && (
                <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setViewRec(null); }}>
                    <div className="modal" style={{ maxWidth: 460 }}>
                        <div style={{
                            padding: "22px 26px", borderBottom: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between", alignItems: "center",
                            background: "linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius: "14px 14px 0 0"
                        }}>
                            <div>
                                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 16, color: "#fff" }}>Review Record</div>
                                <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)", marginTop: 2 }}>{viewRec.quarter} · {viewRec.client}</div>
                            </div>
                            <button onClick={() => setViewRec(null)} style={{ background: "rgba(255,255,255,.15)", border: "none", borderRadius: 8, color: "#fff", padding: "5px 11px", fontSize: 18, cursor: "pointer" }}>&#215;</button>
                        </div>
                        <div style={{ padding: "22px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
                            {[
                                ["Employee", viewRec.employee + " (" + viewRec.empId + ")"],
                                ["Client", viewRec.client],
                                ["Quarter", viewRec.quarter],
                                ["Stakeholder", viewRec.stakeholder],
                                ["Email", viewRec.stakeholderEmail],
                                ["Status", viewRec.status],
                                ["Submitted", viewRec.submittedAt || "—"],
                                ["Hike Given", viewRec.hikeGiven ? viewRec.hikeGiven + "%" : "—"],
                            ].map(([l, v]) => (
                                <div key={l} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #F8FAFC", paddingBottom: 8 }}>
                                    <span style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600 }}>{l}</span>
                                    <span style={{ fontSize: 13, color: "#0D1B2A", fontWeight: 500, textAlign: "right", maxWidth: "65%" }}>{v}</span>
                                </div>
                            ))}
                        </div>
                        <div style={{ padding: "0 26px 22px", display: "flex", gap: 8 }}>
                            <button className="btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 12 }} onClick={() => doExport("PDF", viewRec.employee)}>📄 Export PDF</button>
                            <button className="btn-secondary" style={{ flex: 1, justifyContent: "center", fontSize: 12 }} onClick={() => setViewRec(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}

            {toast && (
                <div className="pop" style={{
                    position: "fixed", bottom: 24, right: 24, background: toast.color,
                    color: "#fff", padding: "12px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600,
                    boxShadow: "0 8px 24px rgba(0,0,0,.25)", zIndex: 999, display: "flex", alignItems: "center", gap: 8
                }}>
                    <span style={{ color: "#fff", opacity: .8 }}>&#10003;</span> {toast.msg}
                </div>
            )}
        </div>
    );
};

export default Reviews;