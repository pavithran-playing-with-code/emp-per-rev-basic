import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import TopBar from "../components/shared/TopBar";
import { Avatar, Badge, Toast } from "../components/shared/UIComponents";
import { QUARTER_SCORES, CLOSED_QUARTERS, ACTIVE_QUARTER, COMP_INIT } from "../data/scoring";

const Scoring = ({ topBarProps }) => {
    const allQtrs = Object.keys(QUARTER_SCORES); // Q1 2026, Q4 2025 … Q1 2025
    const years = [...new Set(allQtrs.map(q => q.split(" ")[1]))].sort().reverse();
    const [selYear, setSelYear] = useState("2026");
    const [quarter, setQuarter] = useState(ACTIVE_QUARTER);
    const [comps, setComps] = useState(COMP_INIT.map(c => ({ ...c })));
    const [hikes, setHikes] = useState({});
    const [locked, setLocked] = useState({});
    const [dirty, setDirty] = useState(false);
    const [toast, setToast] = useState("");
    const [showTrend, setShowTrend] = useState(false);
    const [showGuide, setShowGuide] = useState(false);
    const [guideStep, setGuideStep] = useState(0);
    const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2400); };

    // ── Scoring Walkthrough Data ──────────────────────────────────────────────
    const GUIDE_STEPS = [
        {
            icon: "🎯",
            title: "What is Scoring & Hikes?",
            color: "#E8520A",
            body: "This module is the heart of the EPR (Employee Performance Review) process. It calculates each employee's hike percentage based on how stakeholders — your clients — rated their performance across defined competencies. The better the ratings, the higher the suggested hike.",
            tip: "Think of it as translating client satisfaction into fair, data-backed compensation decisions."
        },
        {
            icon: "⚖️",
            title: "Step 1 — Set Competency Weights",
            color: "#3B82F6",
            body: "Before scores are calculated, you define how much each competency matters. Six competencies are pre-loaded: Quality of Delivery, Communication, Timeliness, Technical Knowledge, Client Satisfaction, and Initiative. Their weights must add up to exactly 100%. You can adjust them each quarter — but closed quarters are locked.",
            tip: "Example: If 'Client Satisfaction' carries 30% weight, it influences the final score 3x more than a 10% competency."
        },
        {
            icon: "📊",
            title: "Step 2 — Understand the Score Column",
            color: "#8B5CF6",
            body: "Each employee's Score (0–100) is a weighted average of all 17 criteria rated by their stakeholder. Stakeholders rate each criterion from 1–5 stars. The system normalises these ratings against your competency weights to produce a single unified score. Higher scores mean better performance.",
            tip: "A score of 85+ is excellent. Below 60 warrants a conversation. The colour coding (green/amber/red) helps you spot issues instantly."
        },
        {
            icon: "💰",
            title: "Step 3 — How the Hike is Calculated",
            color: "#10B981",
            body: "The suggested hike formula is: (Score ÷ 100) × 4 × 6 = Hike %. For a score of 85, that's (85÷100)×4×6 = 20.4%. The multiplier of 6 represents the maximum hike band at Dolluz Corp. This keeps the process transparent, consistent, and defensible.",
            tip: "You can override the suggested hike for any employee by typing a custom value in the Hike % field. Use this sparingly and document the reason."
        },
        {
            icon: "🔒",
            title: "Step 4 — Approve, Override, Lock",
            color: "#F59E0B",
            body: "Each row has three actions: (1) Auto-fill the suggested hike from the formula. (2) Edit the hike manually if there's a business reason to override. (3) Lock the row once finalized — locked rows cannot be changed accidentally. Use Bulk Approve to approve all un-locked employees at once.",
            tip: "Best practice: Review each employee individually, adjust where needed, then lock. Use Bulk Approve only when you're confident across the board."
        },
        {
            icon: "📈",
            title: "Step 5 — Trend Analysis",
            color: "#0D1B2A",
            body: "Click 'Show Trends' to open a per-employee trend panel. You can see how each employee's score and hike have moved quarter-over-quarter. Upward trends signal growth; flat or declining trends are early signals to investigate workload, client feedback, or personal challenges.",
            tip: "Employees with consistent upward trends for 3+ quarters are your top performers and should be considered for promotions or stretch assignments."
        },
        {
            icon: "📅",
            title: "Historical vs Active Quarters",
            color: "#64748B",
            body: "Closed quarters (Q1–Q4 2025) are read-only. You can view scores and approved hikes but cannot change weights or override values. The active quarter (Q1 2026) is where scoring is live. Future quarters are not yet accessible — they unlock when their cycle is activated.",
            tip: "Use the Year filter at the top to switch between 2025 and 2026 data. Historical data is preserved permanently."
        },
        {
            icon: "✅",
            title: "Best Practices Summary",
            color: "#10B981",
            body: "1. Set weights before the quarter begins. 2. Wait until all reviews are submitted before scoring. 3. Review outliers (very high or very low scores) manually. 4. Lock rows once confirmed. 5. Export the final hike sheet to Excel before closing the quarter. 6. Brief your HR team on any manual overrides.",
            tip: "The export button is available on this page — use it to create a permanent record of approved hikes for payroll processing."
        },
    ];

    const isHistorical = CLOSED_QUARTERS.includes(quarter);
    const empScores = QUARTER_SCORES[quarter] || [];
    const MULT = 6;
    const totalW = comps.reduce((s, c) => s + Number(c.weight), 0);
    const weightOk = totalW === 100;

    const updW = (i, v) => { if (isHistorical) return; setComps(p => p.map((c, j) => j === i ? { ...c, weight: Math.max(0, Math.min(100, Number(v) || 0)) } : c)); setDirty(true); };
    const saveW = () => { if (!weightOk) { showToast("Weights must total 100%"); return; } setDirty(false); showToast("Weights saved"); };
    const getHike = code => hikes[quarter] ? hikes[quarter][code] : undefined;
    const setHike = (code, v) => setHikes(p => ({ ...p, [quarter]: { ...(p[quarter] || {}), [code]: v } }));
    const isLocked = code => locked[quarter] ? locked[quarter][code] : false;
    const toggleLk = code => setLocked(p => ({ ...p, [quarter]: { ...(p[quarter] || {}), [code]: p[quarter] ? !p[quarter][code] : true } }));
    const bulkApprove = () => {
        const updates = {};
        empScores.forEach(e => { if (e.score !== null && !isLocked(e.code)) updates[e.code] = ((e.score / 100) * 4 * MULT).toFixed(2); });
        setHikes(p => ({ ...p, [quarter]: { ...(p[quarter] || {}), ...updates } }));
        showToast("All suggested hikes approved");
    };

    const handleYearChange = (y) => {
        setSelYear(y);
        const qs = allQtrs.filter(q => q.endsWith(y));
        if (qs.length > 0) setQuarter(y === "2026" ? ACTIVE_QUARTER : qs[0]);
    };

    // Build per-employee trend across all quarters (chronological)
    const chronoQtrs = [...allQtrs].reverse(); // Q1 2025 → Q1 2026
    const trendData = empScores.map(e => ({
        name: e.name,
        code: e.code,
        trend: chronoQtrs.map(q => {
            const entry = (QUARTER_SCORES[q] || []).find(x => x.code === e.code);
            return { q: q.split(" ")[0] + " '" + q.split(" ")[1].slice(2), score: entry ? entry.score : null, hike: entry ? entry.approvedHike : null };
        })
    }));

    // ── Scoring Guide Modal ─────────────────────────────────────────────────
    const ScoringGuide = () => {
        const step = GUIDE_STEPS[guideStep];
        return (
            <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowGuide(false); }}>
                <div className="modal" style={{ maxWidth: 580 }}>
                    {/* Header */}
                    <div style={{ padding: "0", borderRadius: "14px 14px 0 0", overflow: "hidden" }}>
                        <div style={{ background: `linear-gradient(135deg,${step.color}ee,${step.color}99)`, padding: "28px 28px 20px" }}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                                <div style={{ display: "flex", gap: 6 }}>
                                    {GUIDE_STEPS.map((_, i) => (
                                        <div key={i} onClick={() => setGuideStep(i)} style={{
                                            width: i === guideStep ? 24 : 8, height: 8, borderRadius: 4,
                                            background: i === guideStep ? "#fff" : "rgba(255,255,255,.4)",
                                            cursor: "pointer", transition: "width 0.2s"
                                        }} />
                                    ))}
                                </div>
                                <button onClick={() => setShowGuide(false)} style={{
                                    background: "rgba(255,255,255,.2)", border: "none",
                                    borderRadius: 8, color: "#fff", padding: "4px 10px", fontSize: 16, cursor: "pointer"
                                }}>&#215;</button>
                            </div>
                            <div style={{ fontSize: 40, marginBottom: 10 }}>{step.icon}</div>
                            <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 20, color: "#fff", marginBottom: 4, lineHeight: 1.3 }}>{step.title}</div>
                            <div style={{ fontSize: 11, color: "rgba(255,255,255,.7)", fontWeight: 600 }}>Step {guideStep + 1} of {GUIDE_STEPS.length}</div>
                        </div>
                    </div>

                    {/* Body */}
                    <div style={{ padding: "24px 28px" }}>
                        <p style={{ fontSize: 14, color: "#334155", lineHeight: 1.8, marginBottom: 16 }}>{step.body}</p>
                        <div style={{
                            background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: 10, padding: "12px 16px",
                            display: "flex", gap: 10, alignItems: "flex-start"
                        }}>
                            <span style={{ fontSize: 18, flexShrink: 0 }}>💡</span>
                            <p style={{ fontSize: 13, color: "#78350F", margin: 0, lineHeight: 1.7 }}>{step.tip}</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div style={{ padding: "0 28px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <button className="btn-secondary"
                            disabled={guideStep === 0} onClick={() => setGuideStep(s => s - 1)}
                            style={{ fontSize: 13, opacity: guideStep === 0 ? 0.4 : 1, fontSize: 13, padding: "8px 16px", background: "#F1F5F9", border: "1px solid #E2E8F0", borderRadius: 8, cursor: guideStep === 0 ? "default" : "pointer", color: "#475569" }}>
                            &#8592; Previous
                        </button>
                        <span style={{ fontSize: 12, color: "#94A3B8" }}>Use the dots above to jump to any topic</span>
                        {guideStep < GUIDE_STEPS.length - 1 ? (
                            <button className="btn-primary" style={{ fontSize: 13 }} onClick={() => setGuideStep(s => s + 1)}>
                                Next &#8594;
                            </button>
                        ) : (
                            <button className="btn-primary" style={{ fontSize: 13, background: "#10B981" }} onClick={() => setShowGuide(false)}>
                                Got it ✓
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="fade-in">
            <TopBar title="Scoring & Hike Calculation" subtitle="Internal only — weighted competency scores and hike percentages" {...topBarProps} />

            {/* ── How-to Guide Banner ── */}
            <div style={{
                background: "linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius: 14, padding: "18px 24px", marginBottom: 20,
                display: "flex", alignItems: "center", gap: 16
            }}>
                <div style={{
                    width: 44, height: 44, borderRadius: 12, background: "rgba(232,82,10,.25)", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22
                }}>🎓</div>
                <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 3 }}>New to Scoring & Hikes?</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)" }}>
                        7-step walkthrough: competency weights → score formula → hike calculation → approvals → trend analysis
                    </div>
                </div>
                <button onClick={() => { setGuideStep(0); setShowGuide(true); }} style={{
                    background: "#E8520A", border: "none", borderRadius: 10, color: "#fff",
                    padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 6, flexShrink: 0
                }}>
                    ▶ Open Guide
                </button>
            </div>

            <div style={{ background: "#FFF5F0", border: "1.5px solid #FED7C3", borderRadius: 12, padding: "12px 18px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18 }}>&#128274;</span>
                <span style={{ fontSize: 13, color: "#92400E", fontWeight: 500 }}><strong>Internal Only:</strong> Scores and hike percentages are never visible to stakeholders or employees.</span>
            </div>

            {/* ── Year + Quarter filters ── */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>Year:</span>
                {years.map(y => (
                    <button key={y} className={`tab${selYear === y ? " active" : ""}`} onClick={() => handleYearChange(y)}>{y}</button>
                ))}
                <div style={{ width: 1, height: 20, background: "#E2E8F0", margin: "0 4px" }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>Quarter:</span>
                {allQtrs.filter(q => q.endsWith(selYear)).map(q => (
                    <button key={q} onClick={() => setQuarter(q)}
                        style={{
                            padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", border: "1.5px solid",
                            borderColor: quarter === q ? "#E8520A" : "#E2E8F0",
                            background: quarter === q ? "#FFF5F0" : "#fff",
                            color: quarter === q ? "#E8520A" : "#475569"
                        }}>
                        {q.split(" ")[0]}
                        {q === ACTIVE_QUARTER && <span style={{ marginLeft: 5, fontSize: 9, background: "#10B981", color: "#fff", padding: "1px 5px", borderRadius: 100, fontWeight: 700 }}>LIVE</span>}
                    </button>
                ))}
                {isHistorical && (
                    <span style={{ marginLeft: 6, fontSize: 11, color: "#64748B", background: "#F1F5F9", border: "1px solid #E2E8F0", padding: "3px 10px", borderRadius: 100 }}>
                        📁 Closed · Read-only
                    </span>
                )}
                <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                    <button onClick={() => { setGuideStep(0); setShowGuide(true); }}
                        style={{
                            padding: "7px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer",
                            border: "1.5px solid #E2E8F0", background: "#fff", color: "#475569",
                            display: "flex", alignItems: "center", gap: 5
                        }}>
                        🎓 How-to Guide
                    </button>
                    <button onClick={() => setShowTrend(t => !t)}
                        style={{
                            padding: "7px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer",
                            border: "1.5px solid", borderColor: showTrend ? "#8B5CF6" : "#E2E8F0",
                            background: showTrend ? "#F5F3FF" : "#fff", color: showTrend ? "#7C3AED" : "#475569"
                        }}>
                        📈 {showTrend ? "Hide" : "Show"} Trend Comparison
                    </button>
                </div>
            </div>

            {/* ── Trend Comparison Panel ── */}
            {showTrend && (
                <div className="card" style={{ padding: "20px 24px", marginBottom: 18, overflow: "hidden" }}>
                    <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A", marginBottom: 4 }}>Employee Score Trend — All Quarters</div>
                    <div style={{ fontSize: 12, color: "#64748B", marginBottom: 16 }}>Score /100 progression per employee across {chronoQtrs.length} quarters</div>
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ minWidth: 700 }}>
                            <thead>
                                <tr>
                                    <th style={{ textAlign: "left" }}>Employee</th>
                                    {chronoQtrs.map(q => <th key={q} style={{ textAlign: "center", fontFamily: "'JetBrains Mono',monospace", fontSize: 11 }}>{q.replace(" 20", " '")}</th>)}
                                    <th style={{ textAlign: "center" }}>Trend</th>
                                </tr>
                            </thead>
                            <tbody>
                                {trendData.map(emp => {
                                    const scores = emp.trend.map(t => t.score).filter(s => s !== null);
                                    const delta = scores.length >= 2 ? (scores[scores.length - 1] - scores[0]).toFixed(1) : null;
                                    return (
                                        <tr key={emp.code}>
                                            <td>
                                                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                                    <Avatar name={emp.name} size={26} />
                                                    <div>
                                                        <div style={{ fontWeight: 600, fontSize: 12 }}>{emp.name}</div>
                                                        <div style={{ fontSize: 10, color: "#94A3B8" }}>{emp.code}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            {emp.trend.map((t, ti) => (
                                                <td key={ti} style={{ textAlign: "center" }}>
                                                    {t.score !== null
                                                        ? <div>
                                                            <div style={{
                                                                fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, fontSize: 12,
                                                                color: t.score >= 85 ? "#10B981" : t.score >= 70 ? "#E8520A" : "#EF4444"
                                                            }}>
                                                                {t.score.toFixed(1)}
                                                            </div>
                                                            {t.hike && <div style={{ fontSize: 9, color: "#10B981", fontWeight: 600 }}>{t.hike}%</div>}
                                                        </div>
                                                        : <span style={{ color: "#CBD5E1", fontSize: 12 }}>—</span>}
                                                </td>
                                            ))}
                                            <td style={{ textAlign: "center" }}>
                                                {delta !== null
                                                    ? <span style={{ fontWeight: 700, fontSize: 12, color: parseFloat(delta) >= 0 ? "#10B981" : "#EF4444" }}>
                                                        {parseFloat(delta) >= 0 ? "▲" : "▼"} {Math.abs(parseFloat(delta))}
                                                    </span>
                                                    : <span style={{ color: "#94A3B8" }}>—</span>}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 16 }}>
                {/* ── Competency weights ── */}
                <div className="card" style={{ padding: "20px 22px", alignSelf: "start" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A" }}>Competency Weights</div>
                        <span style={{ fontSize: 10, color: isHistorical ? "#94A3B8" : "#10B981", background: isHistorical ? "#F1F5F9" : "#F0FDF4", padding: "2px 8px", borderRadius: 100 }}>
                            {isHistorical ? "Locked" : "Editable"}
                        </span>
                    </div>
                    <div style={{ fontSize: 12, color: "#64748B", marginBottom: 16 }}>{quarter} · {isHistorical ? "Applied weights" : "Adjust and save"}</div>
                    {comps.map((c, i) => (
                        <div key={i} style={{ marginBottom: 14 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                                <span style={{ fontSize: 12, color: "#475569", fontWeight: 600 }}>{c.name}</span>
                                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                    <input type="number" min={0} max={100} value={c.weight} onChange={e => updW(i, e.target.value)} disabled={isHistorical}
                                        style={{
                                            width: 56, padding: "3px 8px", fontSize: 12, fontWeight: 700, textAlign: "center",
                                            color: isHistorical ? "#94A3B8" : "#E8520A",
                                            border: `1.5px solid ${isHistorical ? "#E2E8F0" : "#FED7C3"}`,
                                            borderRadius: 7, background: isHistorical ? "#F8FAFC" : "#fff"
                                        }} />
                                    <span style={{ fontSize: 11, color: "#94A3B8" }}>%</span>
                                </div>
                            </div>
                            <input type="range" min={0} max={50} value={c.weight} onChange={e => updW(i, e.target.value)}
                                disabled={isHistorical} style={{ width: "100%", accentColor: isHistorical ? "#CBD5E1" : "#E8520A", cursor: isHistorical ? "default" : "pointer" }} />
                        </div>
                    ))}
                    <div style={{ borderTop: "1px solid #F1F5F9", paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>Total</span>
                        <span style={{ fontSize: 15, fontWeight: 800, color: "#10B981" }}>{totalW}%</span>
                    </div>
                    {!isHistorical && (
                        <>
                            {!weightOk && <div style={{ fontSize: 11, color: "#EF4444", background: "#FEF2F2", padding: "8px 12px", borderRadius: 8, marginBottom: 10 }}>Weights must sum to exactly 100%.</div>}
                            <button className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 13, ...(!weightOk ? { background: "#E2E8F0", color: "#94A3B8", cursor: "not-allowed", boxShadow: "none", transform: "none" } : {}) }} onClick={saveW}>
                                {dirty ? "Save Weights" : "Weights Saved"}
                            </button>
                        </>
                    )}
                    <div style={{ marginTop: 10, fontSize: 11, color: "#94A3B8", textAlign: "center" }}>
                        Multiplier: <strong style={{ color: "#E8520A" }}>{MULT}x</strong> · Max hike: <strong style={{ color: "#E8520A" }}>{4 * MULT}%</strong>
                    </div>
                </div>

                {/* ── Results table ── */}
                <div className="card" style={{ overflow: "hidden" }}>
                    <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                        <div>
                            <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A" }}>
                                {isHistorical ? "Closed Appraisal Record" : "Appraisal Results"} — {quarter}
                            </div>
                            {isHistorical && <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>Approved hikes are final and cannot be edited</div>}
                        </div>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                            {!isHistorical && <button className="btn-success" style={{ fontSize: 12 }} onClick={bulkApprove}>Bulk Approve All</button>}
                            <button className="btn-secondary" style={{ fontSize: 12 }} onClick={() => showToast("Excel export ready — download would begin in production")}>📊 Export Excel</button>
                            <button className="btn-secondary" style={{ fontSize: 12 }} onClick={() => showToast("PDF export ready — download would begin in production")}>📄 Export PDF</button>
                        </div>
                    </div>
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ minWidth: isHistorical ? 760 : 860 }}>
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>CTC ($/mo)</th>
                                    <th>Score /100</th>
                                    <th>Rating /4</th>
                                    <th>Suggested %</th>
                                    {isHistorical
                                        ? <th>Approved Hike %</th>
                                        : <><th>Approved %</th><th>New CTC</th><th>Status</th><th>Action</th></>
                                    }
                                </tr>
                            </thead>
                            <tbody>
                                {empScores.map(e => {
                                    const sug = e.score !== null ? ((e.score / 100) * 4 * MULT).toFixed(2) : null;
                                    const fin = isHistorical ? e.approvedHike : getHike(e.code);
                                    const finNum = parseFloat(fin) || 0;
                                    const hikeAmt = fin ? (e.ctc * (finNum / 100)).toFixed(0) : null;
                                    const newCtc = fin ? (e.ctc + parseFloat(hikeAmt)).toFixed(0) : null;
                                    const lk = !isHistorical && isLocked(e.code);
                                    const rowStat = e.score === null ? "Pending" : lk ? "Locked" : (!fin || fin === "") ? "In Progress" : "Approved";
                                    return (
                                        <tr key={e.code} style={{ background: lk ? "#FAFBFF" : "#fff" }}>
                                            <td>
                                                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                                    <Avatar name={e.name} size={28} />
                                                    <div>
                                                        <div style={{ fontWeight: 600, fontSize: 13 }}>{e.name}</div>
                                                        <div style={{ fontSize: 10, color: "#94A3B8" }}>{e.code}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, fontWeight: 600, color: "#475569" }}>${e.ctc.toLocaleString()}</td>
                                            <td style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, color: e.score ? "#0D1B2A" : "#94A3B8" }}>
                                                {e.score !== null ? e.score.toFixed(2) : "—"}
                                            </td>
                                            <td style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, color: e.score ? "#0D1B2A" : "#94A3B8" }}>
                                                {e.score !== null ? ((e.score / 100) * 4).toFixed(3) : "—"}
                                            </td>
                                            <td>{sug ? <span style={{ fontWeight: 700, color: "#E8520A", fontSize: 13 }}>{sug}%</span> : <span style={{ color: "#94A3B8", fontSize: 12 }}>Awaiting</span>}</td>

                                            {isHistorical ? (
                                                <td>
                                                    {e.approvedHike
                                                        ? <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 800, fontSize: 14, color: "#10B981" }}>{e.approvedHike}%</span>
                                                        : <span style={{ color: "#94A3B8" }}>—</span>}
                                                </td>
                                            ) : (
                                                <>
                                                    <td>
                                                        {e.score !== null
                                                            ? <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                                                <input style={{
                                                                    width: 68, padding: "5px 8px", fontSize: 13, fontWeight: 700, textAlign: "center", borderRadius: 8,
                                                                    color: lk ? "#8B5CF6" : "#10B981", background: lk ? "#F5F3FF" : "#fff", borderColor: lk ? "#DDD6FE" : "#E2E8F0"
                                                                }}
                                                                    value={fin || ""} onChange={ev => !lk && setHike(e.code, ev.target.value)} disabled={lk} placeholder="—" />
                                                                <span style={{ fontSize: 12, color: "#64748B" }}>%</span>
                                                            </div>
                                                            : <span style={{ color: "#94A3B8", fontSize: 12 }}>—</span>}
                                                    </td>
                                                    <td style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>
                                                        {newCtc
                                                            ? <div>
                                                                <div style={{ fontWeight: 700, color: "#10B981" }}>${parseFloat(newCtc).toLocaleString()}</div>
                                                                <div style={{ fontSize: 10, color: "#94A3B8" }}>+${parseFloat(hikeAmt).toLocaleString()}/mo</div>
                                                            </div>
                                                            : <span style={{ color: "#94A3B8" }}>—</span>}
                                                    </td>
                                                    <td><Badge status={rowStat} /></td>
                                                    <td>
                                                        {e.score !== null && (
                                                            <button onClick={() => toggleLk(e.code)} style={{ background: lk ? "#EDE9FE" : "#F1F5F9", color: lk ? "#6D28D9" : "#64748B", border: `1.5px solid ${lk ? "#DDD6FE" : "#E2E8F0"}`, borderRadius: 7, padding: "5px 10px", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
                                                                {lk ? "Locked" : "Lock"}
                                                            </button>
                                                        )}
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {toast && <Toast msg={toast} />}
            {showGuide && <ScoringGuide />}
        </div>
    );
};

export default Scoring;