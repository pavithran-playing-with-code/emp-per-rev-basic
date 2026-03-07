import { useState } from "react";
import TopBar from "../components/shared/TopBar";
import { Avatar, Badge, Toast, FieldRow } from "../components/shared/UIComponents";
import { QUARTER_DEF } from "../data/cycles";
import { uid } from "../utils/helpers";

const NewCycleModal = ({ onAdd, onClose, existing }) => {
    const [f, setF] = useState({ year: 2027, quarter: "", start: "", deadline: "", reminders: ["", ""] });
    const [touched, setTouched] = useState(false);
    const upd = (k, v) => setF(p => ({ ...p, [k]: v }));

    const yr = parseInt(f.year);
    const usedQ = existing.filter(c => c.year === yr).map(c => c.quarter);

    // When year changes — reset everything
    const handleYearChange = (v) => setF({ year: v, quarter: "", start: "", deadline: "", reminders: ["", ""] });

    // When quarter is selected — AUTO-POPULATE start and deadline
    const handleQuarterChange = (v) => {
        if (!v) { upd("quarter", ""); return; }
        const q = parseInt(v);
        const def = QUARTER_DEF[q];
        setF(p => ({ ...p, quarter: v, start: `${yr}-${def.start}`, deadline: `${yr}-${def.end}`, reminders: ["", ""] }));
    };

    // ── Dynamic reminder handlers ────────────────────────────────────────────
    const addReminder = () => setF(p => ({ ...p, reminders: [...p.reminders, ""] }));
    const removeReminder = (i) => setF(p => ({ ...p, reminders: p.reminders.filter((_, j) => j !== i) }));
    const updReminder = (i, v) => setF(p => ({ ...p, reminders: p.reminders.map((r, j) => j === i ? v : r) }));

    // ── Validation ───────────────────────────────────────────────────────────
    const getErrors = () => {
        const errs = [];
        if (!f.quarter) { errs.push("Please select a quarter."); return errs; }
        if (!f.start) { errs.push("Start Date is required."); return errs; }
        if (!f.deadline) { errs.push("Deadline is required."); return errs; }

        const startD = new Date(f.start);
        const deadlineD = new Date(f.deadline);
        const q = parseInt(f.quarter);
        const def = QUARTER_DEF[q];

        if (startD.getFullYear() !== yr) errs.push(`Start Date must be in ${yr} — found ${startD.getFullYear()}.`);
        if (deadlineD.getFullYear() !== yr) errs.push(`Deadline must be in ${yr} — found ${deadlineD.getFullYear()}.`);
        if (deadlineD <= startD) errs.push("Deadline must be after Start Date.");

        const qStartBound = new Date(`${yr}-${def.start}`);
        const qEndBound = new Date(`${yr}-${def.end}`);
        if (startD < qStartBound || startD > qEndBound) errs.push(`Start Date must fall within ${def.months} ${yr}.`);
        if (deadlineD < qStartBound || deadlineD > qEndBound) errs.push(`Deadline must fall within ${def.months} ${yr}.`);

        // Validate each filled reminder — each must be > start, < deadline, and > previous filled reminder
        let lastFilledD = startD;
        let lastFilledIdx = -1;
        f.reminders.forEach((r, i) => {
            if (!r) return;
            const rD = new Date(r);
            if (rD <= startD) errs.push(`Reminder ${i + 1} must be after Start Date.`);
            if (rD >= deadlineD) errs.push(`Reminder ${i + 1} must be before Deadline.`);
            if (lastFilledIdx >= 0 && rD <= lastFilledD) errs.push(`Reminder ${i + 1} must be after Reminder ${lastFilledIdx + 1}.`);
            lastFilledD = rD;
            lastFilledIdx = i;
        });

        return errs;
    };

    const errors = getErrors();
    const isValid = errors.length === 0;

    const submit = () => {
        setTouched(true);
        if (!isValid) return;
        const q = parseInt(f.quarter);
        const filled = f.reminders.filter(r => !!r);
        onAdd({
            id: "CY" + uid(),
            q: `Q${q} ${yr}`,
            year: yr, quarter: q,
            start: f.start, deadline: f.deadline,
            r1: filled[0] || "", r2: filled[1] || "",
            reminders: filled,
            status: "Draft", sent: 0, submitted: 0, closed: false, emailHistory: []
        });
    };

    const selDef = f.quarter ? QUARTER_DEF[parseInt(f.quarter)] : null;

    return (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
            <div className="modal">
                {/* Header */}
                <div style={{
                    padding: "22px 28px", borderBottom: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between", alignItems: "center",
                    background: "linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius: "14px 14px 0 0"
                }}>
                    <div>
                        <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 17, color: "#fff" }}>Create New Cycle</div>
                        <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)", marginTop: 2 }}>Select year & quarter — dates auto-fill instantly</div>
                    </div>
                    <button onClick={onClose} style={{ background: "rgba(255,255,255,.15)", border: "none", borderRadius: 8, color: "#fff", padding: "5px 11px", fontSize: 18, cursor: "pointer" }}>&#215;</button>
                </div>

                <div style={{ padding: "22px 28px", display: "flex", flexDirection: "column", gap: 14 }}>

                    {/* Year + Quarter */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        <FieldRow label="Year">
                            <input className="inp" type="number" value={f.year}
                                onChange={e => handleYearChange(e.target.value)} min={2025} max={2035} />
                        </FieldRow>
                        <FieldRow label="Quarter *">
                            <select className="inp" value={f.quarter} onChange={e => handleQuarterChange(e.target.value)}>
                                <option value="">— Select quarter —</option>
                                {[1, 2, 3, 4].map(q => {
                                    const taken = usedQ.includes(q);
                                    return (
                                        <option key={q} value={q} disabled={taken}>
                                            {QUARTER_DEF[q].label}{taken ? " · exists" : ""}
                                        </option>
                                    );
                                })}
                            </select>
                        </FieldRow>
                    </div>

                    {/* Auto-fill confirmation pill */}
                    {selDef && f.start && (
                        <div style={{
                            background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8,
                            padding: "10px 14px", fontSize: 12, color: "#1E40AF", display: "flex", alignItems: "center", gap: 8
                        }}>
                            <span>📅</span>
                            <span>Auto-set: <strong>{f.start}</strong> to <strong>{f.deadline}</strong>
                                <span style={{ marginLeft: 8, opacity: .65 }}>({selDef.months} {yr})</span>
                            </span>
                            <span style={{ marginLeft: "auto", fontSize: 11, color: "#60A5FA" }}>Adjustable below</span>
                        </div>
                    )}

                    {/* Start + Deadline */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        <FieldRow label="Start Date *">
                            <input className="inp" type="date" value={f.start} onChange={e => upd("start", e.target.value)} />
                        </FieldRow>
                        <FieldRow label="Deadline *">
                            <input className="inp" type="date" value={f.deadline} onChange={e => upd("deadline", e.target.value)} />
                        </FieldRow>
                    </div>

                    {/* Dynamic Reminders */}
                    <div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                            <label style={{ fontSize: 12, fontWeight: 600, color: "#475569", textTransform: "uppercase", letterSpacing: 0.4 }}>
                                Reminders
                                <span style={{ marginLeft: 6, fontSize: 11, color: "#94A3B8", fontWeight: 400, textTransform: "none" }}>
                                    ({f.reminders.filter(r => r).length} set · optional)
                                </span>
                            </label>
                            <button onClick={addReminder} style={{
                                background: "#FFF5F0", border: "1.5px solid #FED7AA", borderRadius: 8,
                                color: "#E8520A", fontSize: 11, fontWeight: 700, padding: "4px 10px", cursor: "pointer",
                                display: "flex", alignItems: "center", gap: 4
                            }}>
                                &#43; Add Reminder
                            </button>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            {f.reminders.map((r, i) => (
                                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                    <span style={{
                                        width: 22, height: 22, borderRadius: "50%", background: r ? "#E8520A" : "#F1F5F9",
                                        color: r ? "#fff" : "#94A3B8", display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: 10, fontWeight: 700, flexShrink: 0
                                    }}>R{i + 1}</span>
                                    <input className="inp" type="date" value={r} onChange={e => updReminder(i, e.target.value)}
                                        style={{ flex: 1, borderColor: r ? "#FED7AA" : "" }} />
                                    {f.reminders.length > 1 && (
                                        <button onClick={() => removeReminder(i)} style={{
                                            background: "none", border: "1.5px solid #FCA5A5", borderRadius: 6,
                                            color: "#EF4444", width: 26, height: 26, cursor: "pointer", fontSize: 14, fontWeight: 700,
                                            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                                        }}>&#215;</button>
                                    )}
                                </div>
                            ))}
                        </div>
                        {f.reminders.length === 0 && (
                            <div style={{ fontSize: 12, color: "#94A3B8", textAlign: "center", padding: "8px 0" }}>
                                No reminders added. Click "+ Add Reminder" to schedule automated nudges.
                            </div>
                        )}
                    </div>

                    {/* Info banner */}
                    <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#166534" }}>
                        Cycle saves as <strong>Draft</strong>. Activate only after the quarter start date — early activation is blocked.
                    </div>

                    {/* Validation errors */}
                    {touched && errors.length > 0 && (
                        <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "10px 14px" }}>
                            {errors.map((e, i) => (
                                <div key={i} style={{
                                    fontSize: 12, color: "#EF4444", display: "flex", alignItems: "flex-start", gap: 6,
                                    marginBottom: i < errors.length - 1 ? 4 : 0
                                }}>
                                    <span style={{ flexShrink: 0, marginTop: 1 }}>&#9679;</span> {e}
                                </div>
                            ))}
                        </div>
                    )}
                    {touched && isValid && (
                        <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 8, padding: "8px 14px", fontSize: 12, color: "#166534" }}>
                            ✓ All fields valid — ready to create.
                        </div>
                    )}
                </div>

                <div style={{ padding: "0 28px 24px", display: "flex", gap: 10 }}>
                    <button className="btn-primary" style={{ flex: 1, justifyContent: "center", fontSize: 14 }} onClick={submit}>
                        Create Cycle
                    </button>
                    <button className="btn-secondary" onClick={onClose}>Cancel</button>
                </div>
            </div>
        </div>
    );
};


const Scheduler = ({ employees, cycles, setCycles, topBarProps }) => {
    const allYears = [...new Set(cycles.map(c => c.year))].sort().reverse();
    const [selYear, setSelYear] = useState(2026);
    const [showNew, setShowNew] = useState(false);
    const [editId, setEditId] = useState(null);
    const [expanded, setExpanded] = useState({});
    const [histOpen, setHistOpen] = useState({});
    const [toast, setToast] = useState("");
    const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2400); };

    const togExp = id => setExpanded(p => ({ ...p, [id]: !p[id] }));
    const togHist = id => setHistOpen(p => ({ ...p, [id]: !p[id] }));
    const updCyc = (id, fld, v) => setCycles(p => p.map(c => c.id === id ? { ...c, [fld]: v } : c));
    const closeCyc = id => { setCycles(p => p.map(c => c.id === id ? { ...c, status: "Closed", closed: true } : c)); showToast("Cycle closed"); };

    const activateCyc = id => {
        const today = new Date(); today.setHours(0, 0, 0, 0);

        // Guard 1: only one Active cycle allowed across all years at any time
        const alreadyActive = cycles.find(c => c.status === "Active");
        if (alreadyActive && alreadyActive.id !== id) {
            showToast("Close " + alreadyActive.q + " first — only one Active cycle is allowed at a time");
            return;
        }
        // Guard 2: cannot activate before the cycle's start date
        const cyc = cycles.find(c => c.id === id);
        if (cyc && cyc.start) {
            const startD = new Date(cyc.start); startD.setHours(0, 0, 0, 0);
            if (today < startD) {
                const diff = Math.ceil((startD - today) / (1000 * 60 * 60 * 24));
                showToast("Cannot activate " + cyc.q + " yet — starts in " + diff + " day" + (diff === 1 ? "" : "s") + " (" + cyc.start + ")");
                return;
            }
        }
        setCycles(p => p.map(c => c.id === id ? { ...c, status: "Active" } : c));
        showToast("Cycle activated — " + (cyc ? cyc.q : ""));
    };

    // Returns null if cycle can be activated, or a short reason string if blocked
    const getActivateBlock = (c) => {
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const alreadyActive = cycles.find(x => x.status === "Active");
        if (alreadyActive && alreadyActive.id !== c.id)
            return "Close " + alreadyActive.q + " first";
        if (c.start) {
            const startD = new Date(c.start); startD.setHours(0, 0, 0, 0);
            if (today < startD) {
                const diff = Math.ceil((startD - today) / (1000 * 60 * 60 * 24));
                return "Starts in " + diff + " day" + (diff === 1 ? "" : "s");
            }
        }
        return null; // no block
    };

    const addCycle = nc => {
        setCycles(p => [...p, nc]);
        setSelYear(nc.year);
        setShowNew(false);
        showToast("Cycle created — now viewing " + nc.year);
    };

    const scopeEmps = employees.filter(e => e.allocations.length > 0);
    const yearCycles = cycles.filter(c => c.year === selYear).sort((a, b) => a.quarter - b.quarter);

    // ── Derive year label from actual cycle data — no hardcoded years ──────────
    // "CURRENT" = the year that contains at least one Active cycle
    // "CLOSED"  = every cycle in that year is Closed
    // "UPCOMING"= year has cycles but none Active and none Closed yet
    // (no label) = newly created year with only Draft cycles
    const getYearLabel = (y) => {
        const yCycles = cycles.filter(c => c.year === y);
        if (yCycles.length === 0) return null;
        const hasActive = yCycles.some(c => c.status === "Active");
        const allClosed = yCycles.every(c => c.closed);
        if (hasActive) return { text: "CURRENT", bg: "#10B981" };
        if (allClosed) return { text: "CLOSED", bg: "#94A3B8" };
        const hasAnyScheduled = yCycles.some(c => c.status === "Scheduled");
        if (hasAnyScheduled) return { text: "UPCOMING", bg: "#6366F1" };
        return null; // Draft-only years get no badge
    };

    // Summary stats for selected year (for closed years)
    const closedYear = yearCycles.every(c => c.closed);
    const yearStats = {
        totalSent: yearCycles.reduce((s, c) => s + c.sent, 0),
        totalSubmitted: yearCycles.reduce((s, c) => s + c.submitted, 0),
        totalEmails: yearCycles.reduce((s, c) => s + c.emailHistory.length, 0),
    };

    return (
        <div className="fade-in">
            <TopBar title="Cycle Scheduler" subtitle="Configure and manage quarterly review cycles with auto-trigger" {...topBarProps} />

            {/* ── Year selector + action ── */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>Year:</span>
                {allYears.map(y => {
                    const lbl = getYearLabel(y);
                    return (
                        <button key={y} className={`tab${selYear === y ? " active" : ""}`} onClick={() => { setSelYear(y); setEditId(null); }}>
                            {y}
                            {lbl && (
                                <span style={{
                                    marginLeft: 5, fontSize: 9, background: selYear === y ? "rgba(255,255,255,.3)" : lbl.bg,
                                    color: "#fff", padding: "1px 6px", borderRadius: 100, fontWeight: 700
                                }}>
                                    {lbl.text}
                                </span>
                            )}
                        </button>
                    );
                })}
                <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                    {!closedYear && <button className="btn-primary" onClick={() => setShowNew(true)}>+ Create New Cycle</button>}
                    {closedYear && (
                        <div style={{ display: "flex", gap: 8 }}>
                            <button className="btn-ghost" style={{ fontSize: 12 }} onClick={() => showToast("Year PDF export for " + selYear + " — download would begin in production")}>📥 Export Year PDF</button>
                            <button className="btn-ghost" style={{ fontSize: 12 }} onClick={() => showToast("Year Excel export for " + selYear + " — download would begin in production")}>📊 Export Year Excel</button>
                        </div>
                    )}
                </div>
            </div>

            {/* ── Closed year summary bar ── */}
            {closedYear && (
                <div style={{
                    background: "#F8FAFC", border: "1.5px solid #E2E8F0", borderRadius: 12, padding: "14px 20px", marginBottom: 18,
                    display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap"
                }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B" }}>📁 {selYear} — Full Year Summary</div>
                    <div style={{ display: "flex", gap: 20 }}>
                        {[
                            { l: "Cycles Run", v: yearCycles.length, c: "#0D1B2A" },
                            { l: "Total Sent", v: yearStats.totalSent, c: "#3B82F6" },
                            { l: "Submitted", v: yearStats.totalSubmitted, c: "#10B981" },
                            { l: "Emails Sent", v: yearStats.totalEmails, c: "#8B5CF6" },
                        ].map(s => (
                            <div key={s.l} style={{ textAlign: "center" }}>
                                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 20, color: s.c }}>{s.v}</div>
                                <div style={{ fontSize: 10, color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{s.l}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ── Cycle cards ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {yearCycles.map(c => {
                    const isEd = editId === c.id && !c.closed;
                    const isExp = expanded[c.id];
                    const isHist = histOpen[c.id];
                    const headerBg = c.status === "Active" ? "#E8520A" : c.closed ? "#64748B" : "#F1F5F9";
                    const headerFg = (c.status === "Active" || c.closed) ? "#fff" : "#94A3B8";
                    const completionPct = c.sent > 0 ? Math.round((c.submitted / c.sent) * 100) : 0;

                    return (
                        <div key={c.id} className="card" style={{
                            border: c.status === "Active" ? "2px solid rgba(232,82,10,.22)" : c.closed ? "1.5px solid #E2E8F0" : "1.5px solid #E2E8F0",
                            overflow: "hidden", opacity: c.closed ? 0.92 : 1
                        }}>

                            <div style={{ padding: "20px 24px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                                    {/* Quarter badge */}
                                    <div style={{
                                        width: 56, height: 56, borderRadius: 12, flexShrink: 0, background: headerBg, color: headerFg,
                                        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                                        fontFamily: "'Sora',sans-serif", fontWeight: 800
                                    }}>
                                        <div style={{ fontSize: 13 }}>{c.q.split(" ")[0]}</div>
                                        <div style={{ fontSize: 10, opacity: 0.75 }}>{c.year}</div>
                                    </div>

                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                                            <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 15, color: "#0D1B2A" }}>{c.q}</span>
                                            <Badge status={c.status} />
                                            {c.status === "Active" && <span style={{ fontSize: 11, color: "#E8520A", background: "#FFF5F0", padding: "2px 8px", borderRadius: 100, fontWeight: 600 }}>{c.sent - c.submitted} pending · {c.submitted} submitted</span>}
                                            {c.closed && c.sent > 0 && (
                                                <span style={{ fontSize: 11, color: "#10B981", background: "#F0FDF4", padding: "2px 8px", borderRadius: 100, fontWeight: 600 }}>
                                                    {completionPct}% completion · {c.submitted}/{c.sent} submitted
                                                </span>
                                            )}
                                        </div>

                                        {/* Dates row */}
                                        {isEd ? (
                                            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                                                {[["start", "Start"], ["deadline", "Deadline"], ["r1", "Reminder 1"], ["r2", "Reminder 2"]].map(([fld, lbl]) => (
                                                    <div key={fld}>
                                                        <label style={{ fontSize: 10, color: "#94A3B8", fontWeight: 600, display: "block", marginBottom: 3, textTransform: "uppercase" }}>{lbl}</label>
                                                        <input type="date" value={c[fld]} onChange={e => updCyc(c.id, fld, e.target.value)} style={{ fontSize: 12, padding: "5px 9px", width: "auto" }} />
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div style={{ display: "flex", gap: 20, fontSize: 12, color: "#64748B", flexWrap: "wrap" }}>
                                                <span>Start: <strong style={{ color: "#0D1B2A" }}>{c.start}</strong></span>
                                                <span>Deadline: <strong style={{ color: "#0D1B2A" }}>{c.deadline}</strong></span>
                                                {c.r1 && <span>R1: <strong style={{ color: "#0D1B2A" }}>{c.r1}</strong></span>}
                                                {c.r2 && <span>R2: <strong style={{ color: "#0D1B2A" }}>{c.r2}</strong></span>}
                                            </div>
                                        )}
                                    </div>

                                    {/* Progress counter for active/closed */}
                                    {(c.status === "Active" || (c.closed && c.sent > 0)) && (
                                        <div style={{ textAlign: "right", flexShrink: 0, marginRight: 8 }}>
                                            <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 22, color: "#0D1B2A" }}>{c.submitted}/{c.sent}</div>
                                            <div style={{ fontSize: 11, color: "#64748B" }}>submitted</div>
                                            <div className="progress-bar" style={{ marginTop: 6, width: 100 }}>
                                                <div className="progress-fill" style={{ width: `${completionPct}%`, background: c.closed ? "#10B981" : "#E8520A" }} />
                                            </div>
                                        </div>
                                    )}

                                    {/* Action buttons — suppressed for closed cycles */}
                                    {!c.closed && (
                                        <div style={{ display: "flex", gap: 6, flexShrink: 0, flexWrap: "wrap" }}>
                                            {isEd ? (
                                                <>
                                                    <button className="btn-primary" style={{ fontSize: 12 }} onClick={() => { setEditId(null); showToast("Cycle saved"); }}>Save</button>
                                                    <button className="btn-ghost" style={{ fontSize: 12 }} onClick={() => setEditId(null)}>Cancel</button>
                                                </>
                                            ) : (
                                                <button className="btn-secondary" style={{ fontSize: 12 }} onClick={() => setEditId(c.id)}>Edit Dates</button>
                                            )}
                                            {c.status === "Active" && !isEd && <button className="btn-primary" style={{ fontSize: 12 }} onClick={() => showToast("Reminders sent to " + (c.sent - c.submitted) + " pending stakeholders for " + c.q)}>Send Reminders</button>}
                                            {(c.status === "Scheduled" || c.status === "Draft") && !isEd && (() => {
                                                const block = getActivateBlock(c);
                                                return block ? (
                                                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                                                        <button className="btn-ghost" style={{ fontSize: 12, opacity: 0.45, cursor: "not-allowed", border: "1.5px dashed #CBD5E1", color: "#94A3B8" }} disabled>Activate</button>
                                                        <span style={{ fontSize: 9, color: "#EF4444", fontWeight: 600, textAlign: "center", maxWidth: 90, lineHeight: 1.3 }}>{block}</span>
                                                    </div>
                                                ) : (
                                                    <button className="btn-ghost" style={{ fontSize: 12 }} onClick={() => activateCyc(c.id)}>Activate</button>
                                                );
                                            })()}
                                            {c.status === "Active" && !isEd && <button className="btn-danger" style={{ fontSize: 12 }} onClick={() => closeCyc(c.id)}>Close Cycle</button>}
                                        </div>
                                    )}

                                    {c.closed && (
                                        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                                            <button className="btn-ghost" style={{ fontSize: 11 }} onClick={() => showToast(c.q + " report — PDF download would begin in production")}>📄 View Report</button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Expand tabs */}
                            <div style={{ borderTop: "1px solid #F1F5F9", display: "flex" }}>
                                <button onClick={() => togExp(c.id)} style={{
                                    flex: 1, padding: "10px 20px", background: "#FAFBFF", border: "none", cursor: "pointer",
                                    fontSize: 12, fontWeight: 600, color: "#475569", display: "flex", alignItems: "center", gap: 6, borderRight: "1px solid #F1F5F9"
                                }}>
                                    Employees in Scope ({scopeEmps.length}) {isExp ? "▲" : "▼"}
                                </button>
                                <button onClick={() => togHist(c.id)} style={{
                                    flex: 1, padding: "10px 20px", background: "#FAFBFF", border: "none", cursor: "pointer",
                                    fontSize: 12, fontWeight: 600, color: "#475569", display: "flex", alignItems: "center", gap: 6
                                }}>
                                    Email Trigger History ({c.emailHistory.length}) {isHist ? "▲" : "▼"}
                                </button>
                            </div>

                            {isExp && (
                                <div className="slide-down" style={{ borderTop: "1px solid #F1F5F9", padding: "16px 20px", background: "#FAFBFF" }}>
                                    <div style={{ fontSize: 12, color: "#64748B", marginBottom: 12, fontWeight: 600 }}>Employees included in {c.q}</div>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                        {scopeEmps.map((e, i) => (
                                            <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, background: "#fff", border: "1.5px solid #E2E8F0", borderRadius: 9, padding: "7px 12px" }}>
                                                <Avatar name={e.name} size={24} />
                                                <div>
                                                    <div style={{ fontSize: 12, fontWeight: 600, color: "#1E293B" }}>{e.name}</div>
                                                    <div style={{ fontSize: 10, color: "#94A3B8" }}>{e.allocations.map(a => a.clientName.split(" ")[0]).join(", ")}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {isHist && (
                                <div className="slide-down" style={{ borderTop: "1px solid #F1F5F9", padding: "16px 20px", background: "#FAFBFF" }}>
                                    <div style={{ fontSize: 12, color: "#64748B", marginBottom: 12, fontWeight: 600 }}>Email log for {c.q}</div>
                                    {c.emailHistory.length === 0 ? (
                                        <div style={{ fontSize: 13, color: "#94A3B8", fontStyle: "italic" }}>No emails triggered yet.</div>
                                    ) : (
                                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                            {c.emailHistory.map((h, i) => (
                                                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, background: "#fff", border: "1px solid #E2E8F0", borderRadius: 9, padding: "10px 14px" }}>
                                                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: h.type === "Cycle Closed" ? "#64748B" : "#10B981", flexShrink: 0 }} />
                                                    <div style={{ flex: 1 }}>
                                                        <div style={{ fontSize: 13, fontWeight: 600, color: "#1E293B" }}>{h.type}</div>
                                                        <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 1 }}>{h.notes}</div>
                                                    </div>
                                                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                                                        <div style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>{h.recipients} recipients</div>
                                                        <div style={{ fontSize: 11, color: "#94A3B8" }}>{h.at}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {showNew && <NewCycleModal onAdd={addCycle} onClose={() => setShowNew(false)} existing={cycles} />}
            {toast && <Toast msg={toast} />}
        </div>
    );
};

export { NewCycleModal };
export default Scheduler;