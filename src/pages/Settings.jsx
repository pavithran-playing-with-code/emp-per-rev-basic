import { useState } from "react";
import TopBar from "../components/shared/TopBar";
import { Toast } from "../components/shared/UIComponents";
import { uid } from "../utils/helpers";

// ─── Settings ─────────────────────────────────────────────────────────────────

const Settings = ({ topBarProps }) => {
    const [activeTab, setActiveTab] = useState(0);
    const [toast, setToast] = useState("");
    const showToast = (msg, c) => { setToast({ msg, color: c || "#0D1B2A" }); setTimeout(() => setToast(""), 2800); };

    // ── User management state ──
    const [users, setUsers] = useState([
        { id: "U1", name: "Super Admin", email: "admin@dolluz.com", role: "Super Admin", status: "Active", lastLogin: "Mar 07, 2026 09:12", avatar: "S" },
        { id: "U2", name: "Arjun K", email: "arjun.k@dolluz.com", role: "Admin", status: "Active", lastLogin: "Mar 07, 2026 08:55", avatar: "A" },
        { id: "U3", name: "Vijay S", email: "vijay.s@dolluz.com", role: "Sub-Admin", status: "Active", lastLogin: "Mar 06, 2026 17:30", avatar: "V" },
        { id: "U4", name: "Priya HR", email: "priya.hr@dolluz.com", role: "HR Viewer", status: "Active", lastLogin: "Mar 05, 2026 11:00", avatar: "P" },
        { id: "U5", name: "Ravi Ops", email: "ravi.ops@dolluz.com", role: "Viewer", status: "Inactive", lastLogin: "Feb 20, 2026 09:00", avatar: "R" },
    ]);
    const [showAddUser, setShowAddUser] = useState(false);
    const [editUser, setEditUser] = useState(null);
    const [newUser, setNewUser] = useState({ name: "", email: "", role: "Viewer", status: "Active" });
    const ROLES = ["Super Admin", "Admin", "Sub-Admin", "HR Viewer", "Viewer"];
    const roleColor = r => ({ "Super Admin": "#E8520A", "Admin": "#3B82F6", "Sub-Admin": "#8B5CF6", "HR Viewer": "#10B981", "Viewer": "#94A3B8" }[r] || "#94A3B8");
    const roleBg = r => ({ "Super Admin": "#FFF5F0", "Admin": "#EFF6FF", "Sub-Admin": "#F5F3FF", "HR Viewer": "#F0FDF4", "Viewer": "#F8FAFC" }[r] || "#F8FAFC");

    const saveUser = () => {
        if (!newUser.name || !newUser.email) { showToast("Name and email are required", "#EF4444"); return; }
        if (editUser) {
            setUsers(p => p.map(u => u.id === editUser ? { ...u, ...newUser } : u));
            showToast(newUser.name + " updated");
        } else {
            setUsers(p => [...p, { ...newUser, id: "U" + uid(), lastLogin: "Never", avatar: newUser.name[0].toUpperCase() }]);
            showToast(newUser.name + " added — welcome email sent", "#10B981");
        }
        setShowAddUser(false); setEditUser(null); setNewUser({ name: "", email: "", role: "Viewer", status: "Active" });
    };
    const toggleUserStatus = id => setUsers(p => p.map(u => u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u));
    const resetPassword = u => showToast("Password reset email sent to " + u.email, "#3B82F6");
    const deleteUser = id => { setUsers(p => p.filter(u => u.id !== id)); showToast("User removed"); };

    // ── Announcements state ──
    const [announcements, setAnnouncements] = useState([
        { id: "AN1", title: "Q1 2026 EPR Cycle is now Active", body: "Review cycle has started. Please check your assigned employees and ensure stakeholders are notified.", author: "Super Admin", date: "Jan 15, 2026", priority: "High", read: 3 },
        { id: "AN2", title: "New Scoring Weights Effective Q1 2026", body: "Competency weights have been updated. Quality of Delivery now carries 30% weight. Please review the Scoring module for details.", author: "Arjun K", date: "Jan 10, 2026", priority: "Medium", read: 5 },
        { id: "AN3", title: "System Maintenance — Mar 10, 2026", body: "Portal will be unavailable from 2:00 AM to 4:00 AM IST for scheduled maintenance.", author: "Super Admin", date: "Mar 05, 2026", priority: "Low", read: 4 },
    ]);
    const [newAnn, setNewAnn] = useState({ title: "", body: "", priority: "Medium" });
    const postAnnouncement = () => {
        if (!newAnn.title || !newAnn.body) { showToast("Title and message are required", "#EF4444"); return; }
        setAnnouncements(p => [{ id: "AN" + uid(), ...newAnn, author: "Super Admin", date: "Mar 07, 2026", read: 0 }, ...p]);
        setNewAnn({ title: "", body: "", priority: "Medium" });
        showToast("Announcement posted to all sub-users", "#10B981");
    };
    const prioColor = p => ({ High: "#EF4444", Medium: "#F59E0B", Low: "#10B981" }[p] || "#94A3B8");
    const prioBg = p => ({ High: "#FEF2F2", Medium: "#FFFBEB", Low: "#F0FDF4" }[p] || "#F8FAFC");

    // ── Security state ──
    const [sec, setSec] = useState({ sessionTimeout: "30", maxLoginAttempts: "5", lockoutDuration: "15", enforce2FA: false, passwordMinLen: "8", requireSpecialChar: true, requireUppercase: true, requireNumber: true, logoutOnClose: false });
    const updSec = (k, v) => setSec(p => ({ ...p, [k]: v }));

    // ── Profile state ──
    const [profile, setProfile] = useState({ name: "Super Admin", email: "admin@dolluz.com", phone: "9876543210", designation: "CEO", company: "Dolluz Corp", timezone: "IST (UTC+5:30)" });
    const [pwForm, setPwForm] = useState({ current: "", newpw: "", confirm: "" });

    const Tab = ({ i, label, icon }) => (
        <button onClick={() => setActiveTab(i)} style={{
            padding: "12px 18px", border: "none", cursor: "pointer", fontSize: 12, fontWeight: activeTab === i ? 700 : 500,
            background: activeTab === i ? "#FFF5F0" : "#fff", color: activeTab === i ? "#E8520A" : "#475569",
            borderBottom: activeTab === i ? "2.5px solid #E8520A" : "2.5px solid transparent",
            display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap"
        }}>
            <span dangerouslySetInnerHTML={{ __html: icon }} /> {label}
        </button>
    );

    return (
        <div className="fade-in">
            <TopBar title="System Settings" subtitle="Admin panel — users, security, announcements, system config" {...topBarProps} />

            <div className="card" style={{ marginBottom: 0, overflow: "hidden" }}>
                <div style={{ display: "flex", borderBottom: "1px solid #F1F5F9", overflowX: "auto" }}>
                    <Tab i={0} label="User Management" icon="&#128101;" />
                    <Tab i={1} label="Security & Access" icon="&#128274;" />
                    <Tab i={2} label="Announcements" icon="&#128226;" />
                    <Tab i={3} label="My Profile" icon="&#128100;" />
                    <Tab i={4} label="System Config" icon="&#9881;" />
                </div>

                {/* ── Tab 0: User Management ── */}
                {activeTab === 0 && (
                    <div style={{ padding: "24px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                            <div>
                                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 15, color: "#0D1B2A" }}>Portal Users</div>
                                <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>Manage who can log in, their roles and permissions</div>
                            </div>
                            <button className="btn-primary" style={{ fontSize: 12 }} onClick={() => { setEditUser(null); setNewUser({ name: "", email: "", role: "Viewer", status: "Active" }); setShowAddUser(true); }}>+ Add User</button>
                        </div>

                        {/* Role permission matrix */}
                        <div style={{ background: "#F8FAFC", borderRadius: 10, padding: "14px 18px", marginBottom: 18, border: "1px solid #F1F5F9" }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: "#475569", marginBottom: 10 }}>Role Permission Matrix</div>
                            <div style={{ overflowX: "auto" }}>
                                <table style={{ minWidth: 600, fontSize: 11 }}>
                                    <thead>
                                        <tr>
                                            <th style={{ textAlign: "left", width: 140 }}>Module</th>
                                            {ROLES.map(r => <th key={r} style={{ textAlign: "center", color: roleColor(r) }}>{r}</th>)}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            ["Employee Database", true, true, false, true, false],
                                            ["Client Config", true, true, true, false, false],
                                            ["Review Management", true, true, true, true, true],
                                            ["Scoring & Hikes", true, true, false, false, false],
                                            ["Cycle Scheduler", true, true, true, false, false],
                                            ["Reports", true, true, true, true, true],
                                            ["Settings", true, false, false, false, false],
                                        ].map(([mod, ...perms]) => (
                                            <tr key={mod}>
                                                <td style={{ fontSize: 12, fontWeight: 500 }}>{mod}</td>
                                                {perms.map((p, i) => (
                                                    <td key={i} style={{ textAlign: "center" }}>
                                                        {p ? <span style={{ color: "#10B981", fontWeight: 700 }}>✓</span> : <span style={{ color: "#E2E8F0" }}>✗</span>}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* User list */}
                        <table>
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Last Login</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id}>
                                        <td>
                                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                                <div style={{
                                                    width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#E8520A,#FF8C5A)",
                                                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#fff", flexShrink: 0
                                                }}>
                                                    {u.avatar}
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</div>
                                                    <div style={{ fontSize: 11, color: "#94A3B8" }}>{u.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span style={{ background: roleBg(u.role), color: roleColor(u.role), borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600 }}>{u.role}</span>
                                        </td>
                                        <td>
                                            <span style={{
                                                background: u.status === "Active" ? "#F0FDF4" : "#F8FAFC", color: u.status === "Active" ? "#10B981" : "#94A3B8",
                                                borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600
                                            }}>{u.status}</span>
                                        </td>
                                        <td style={{ fontSize: 12, color: "#475569" }}>{u.lastLogin}</td>
                                        <td>
                                            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                                                <button className="btn-ghost" style={{ fontSize: 11 }} onClick={() => { setEditUser(u.id); setNewUser({ name: u.name, email: u.email, role: u.role, status: u.status }); setShowAddUser(true); }}>Edit</button>
                                                <button className="btn-ghost" style={{ fontSize: 11 }} onClick={() => resetPassword(u)}>Reset Pwd</button>
                                                <button className="btn-ghost" style={{ fontSize: 11, color: u.status === "Active" ? "#F59E0B" : "#10B981" }} onClick={() => toggleUserStatus(u.id)}>
                                                    {u.status === "Active" ? "Deactivate" : "Activate"}
                                                </button>
                                                {u.role !== "Super Admin" && (
                                                    <button className="btn-ghost" style={{ fontSize: 11, color: "#EF4444" }} onClick={() => deleteUser(u.id)}>Remove</button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Add/Edit User Modal */}
                        {showAddUser && (
                            <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowAddUser(false); }}>
                                <div className="modal" style={{ maxWidth: 440 }}>
                                    <div style={{ padding: "22px 26px", borderBottom: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between" }}>
                                        <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 16, color: "#0D1B2A" }}>
                                            {editUser ? "Edit User" : "Add Portal User"}
                                        </div>
                                        <button onClick={() => setShowAddUser(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#94A3B8" }}>&#215;</button>
                                    </div>
                                    <div style={{ padding: "22px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
                                        {[["Full Name", "name", "text"], ["Email Address", "email", "email"]].map(([l, k, t]) => (
                                            <div key={k}>
                                                <label style={{ fontSize: 12, color: "#64748B", fontWeight: 600, display: "block", marginBottom: 5 }}>{l} *</label>
                                                <input className="inp" type={t} value={newUser[k]} onChange={e => setNewUser(p => ({ ...p, [k]: e.target.value }))} placeholder={l} />
                                            </div>
                                        ))}
                                        <div>
                                            <label style={{ fontSize: 12, color: "#64748B", fontWeight: 600, display: "block", marginBottom: 5 }}>Role *</label>
                                            <select className="inp" value={newUser.role} onChange={e => setNewUser(p => ({ ...p, role: e.target.value }))}>
                                                {ROLES.filter(r => r !== "Super Admin").map(r => <option key={r}>{r}</option>)}
                                            </select>
                                        </div>
                                        <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#166534" }}>
                                            {editUser ? "Changes take effect immediately." : "A welcome email with login credentials will be sent automatically."}
                                        </div>
                                    </div>
                                    <div style={{ padding: "0 26px 22px", display: "flex", gap: 8 }}>
                                        <button className="btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={saveUser}>{editUser ? "Save Changes" : "Add User"}</button>
                                        <button className="btn-secondary" onClick={() => setShowAddUser(false)}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ── Tab 1: Security & Access ── */}
                {activeTab === 1 && (
                    <div style={{ padding: "24px" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                            {/* Password Policy */}
                            <div>
                                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A", marginBottom: 16 }}>Password Policy</div>
                                {[
                                    ["Minimum Length", "passwordMinLen", "number"],
                                    ["Max Login Attempts", "maxLoginAttempts", "number"],
                                    ["Lockout Duration (min)", "lockoutDuration", "number"],
                                ].map(([l, k, t]) => (
                                    <div key={k} style={{ marginBottom: 14 }}>
                                        <label style={{ fontSize: 12, color: "#64748B", fontWeight: 500, display: "block", marginBottom: 5 }}>{l}</label>
                                        <input className="inp" type={t} value={sec[k]} onChange={e => updSec(k, e.target.value)} style={{ maxWidth: 120 }} />
                                    </div>
                                ))}
                                {[
                                    ["Require Special Character", "requireSpecialChar"],
                                    ["Require Uppercase Letter", "requireUppercase"],
                                    ["Require Numeric Digit", "requireNumber"],
                                ].map(([l, k]) => (
                                    <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                                        <input type="checkbox" checked={sec[k]} onChange={e => updSec(k, e.target.checked)} style={{ width: 16, height: 16 }} />
                                        <label style={{ fontSize: 13, color: "#475569", cursor: "pointer" }}>{l}</label>
                                    </div>
                                ))}
                            </div>

                            {/* Session & 2FA */}
                            <div>
                                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A", marginBottom: 16 }}>Session & Authentication</div>
                                <div style={{ marginBottom: 14 }}>
                                    <label style={{ fontSize: 12, color: "#64748B", fontWeight: 500, display: "block", marginBottom: 5 }}>Session Timeout (minutes)</label>
                                    <input className="inp" type="number" value={sec.sessionTimeout} onChange={e => updSec("sessionTimeout", e.target.value)} style={{ maxWidth: 120 }} />
                                </div>
                                {[
                                    ["Enforce Two-Factor Auth (2FA)", "enforce2FA"],
                                    ["Auto-logout on browser close", "logoutOnClose"],
                                ].map(([l, k]) => (
                                    <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                                        <input type="checkbox" checked={sec[k]} onChange={e => updSec(k, e.target.checked)} style={{ width: 16, height: 16 }} />
                                        <label style={{ fontSize: 13, color: "#475569", cursor: "pointer" }}>{l}</label>
                                    </div>
                                ))}
                                <div style={{ marginTop: 20, background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "12px 14px" }}>
                                    <div style={{ fontSize: 12, fontWeight: 700, color: "#991B1B", marginBottom: 6 }}>Admin Login Security</div>
                                    <div style={{ fontSize: 12, color: "#7F1D1D" }}>Admin sessions require re-authentication after {sec.sessionTimeout} minutes of inactivity. Failed attempts beyond {sec.maxLoginAttempts} will lock the account for {sec.lockoutDuration} minutes.</div>
                                </div>
                                <div style={{ marginTop: 16, background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 8, padding: "12px 14px" }}>
                                    <div style={{ fontSize: 12, fontWeight: 700, color: "#166534", marginBottom: 6 }}>Audit Log</div>
                                    {[
                                        "Mar 07, 2026 09:12 — Super Admin logged in",
                                        "Mar 07, 2026 08:55 — Arjun K logged in",
                                        "Mar 06, 2026 17:30 — Vijay S updated employee record",
                                        "Mar 06, 2026 16:00 — Super Admin added new user Priya HR",
                                    ].map((l, i) => <div key={i} style={{ fontSize: 11, color: "#166534", marginBottom: 3 }}>{l}</div>)}
                                </div>
                            </div>
                        </div>
                        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                            <button className="btn-primary" style={{ fontSize: 12 }} onClick={() => showToast("Security settings saved", "#10B981")}>Save Security Settings</button>
                            <button className="btn-danger" style={{ fontSize: 12 }} onClick={() => showToast("All active sessions terminated", "#EF4444")}>Force Logout All Users</button>
                        </div>
                    </div>
                )}

                {/* ── Tab 2: Announcements ── */}
                {activeTab === 2 && (
                    <div style={{ padding: "24px" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 20 }}>
                            {/* Compose */}
                            <div>
                                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A", marginBottom: 16 }}>New Announcement</div>
                                <div style={{ marginBottom: 12 }}>
                                    <label style={{ fontSize: 12, color: "#64748B", fontWeight: 500, display: "block", marginBottom: 5 }}>Title *</label>
                                    <input className="inp" value={newAnn.title} onChange={e => setNewAnn(p => ({ ...p, title: e.target.value }))} placeholder="Announcement title" />
                                </div>
                                <div style={{ marginBottom: 12 }}>
                                    <label style={{ fontSize: 12, color: "#64748B", fontWeight: 500, display: "block", marginBottom: 5 }}>Priority</label>
                                    <select className="inp" value={newAnn.priority} onChange={e => setNewAnn(p => ({ ...p, priority: e.target.value }))}>
                                        {["High", "Medium", "Low"].map(p => <option key={p}>{p}</option>)}
                                    </select>
                                </div>
                                <div style={{ marginBottom: 16 }}>
                                    <label style={{ fontSize: 12, color: "#64748B", fontWeight: 500, display: "block", marginBottom: 5 }}>Message *</label>
                                    <textarea className="inp" rows={5} value={newAnn.body}
                                        onChange={e => setNewAnn(p => ({ ...p, body: e.target.value }))}
                                        placeholder="Write your announcement here..."
                                        style={{ resize: "vertical", fontFamily: "'DM Sans',sans-serif" }} />
                                </div>
                                <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#1E40AF", marginBottom: 14 }}>
                                    Will be broadcast to all {users.filter(u => u.status === "Active").length} active portal users on the next login.
                                </div>
                                <button className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 13 }} onClick={postAnnouncement}>
                                    📢 Post Announcement
                                </button>
                            </div>
                            {/* History */}
                            <div>
                                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A", marginBottom: 16 }}>Posted Announcements ({announcements.length})</div>
                                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                    {announcements.map(a => (
                                        <div key={a.id} style={{
                                            background: "#F8FAFC", borderRadius: 10, padding: "14px 16px", border: "1px solid #F1F5F9",
                                            borderLeft: `3px solid ${prioColor(a.priority)}`
                                        }}>
                                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                                                <div style={{ fontWeight: 600, fontSize: 13, color: "#0D1B2A", flex: 1 }}>{a.title}</div>
                                                <span style={{ background: prioBg(a.priority), color: prioColor(a.priority), borderRadius: 20, padding: "2px 8px", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{a.priority}</span>
                                            </div>
                                            <div style={{ fontSize: 12, color: "#64748B", marginTop: 5, lineHeight: 1.6 }}>{a.body}</div>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: "#94A3B8" }}>
                                                <span>{a.author} · {a.date}</span>
                                                <span>{a.read} users read</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── Tab 3: My Profile ── */}
                {activeTab === 3 && (
                    <div style={{ padding: "24px" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                            {/* Profile info */}
                            <div>
                                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20, padding: "16px", background: "linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius: 12 }}>
                                    <div style={{
                                        width: 54, height: 54, borderRadius: "50%", background: "linear-gradient(135deg,#E8520A,#FF8C5A)",
                                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#fff", flexShrink: 0
                                    }}>S</div>
                                    <div>
                                        <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>{profile.name}</div>
                                        <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)" }}>{profile.designation} · {profile.company}</div>
                                        <div style={{ fontSize: 11, color: "rgba(255,255,255,.4)", marginTop: 2 }}>{profile.email}</div>
                                    </div>
                                </div>
                                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A", marginBottom: 14 }}>Edit Profile</div>
                                {[["Full Name", "name"], ["Phone", "phone"], ["Designation", "designation"], ["Company", "company"], ["Timezone", "timezone"]].map(([l, k]) => (
                                    <div key={k} style={{ marginBottom: 12 }}>
                                        <label style={{ fontSize: 12, color: "#64748B", fontWeight: 500, display: "block", marginBottom: 5 }}>{l}</label>
                                        <input className="inp" value={profile[k]} onChange={e => setProfile(p => ({ ...p, [k]: e.target.value }))} />
                                    </div>
                                ))}
                                <div style={{ marginBottom: 12 }}>
                                    <label style={{ fontSize: 12, color: "#64748B", fontWeight: 500, display: "block", marginBottom: 5 }}>Email (read-only)</label>
                                    <input className="inp" value={profile.email} readOnly style={{ background: "#F8FAFC", color: "#94A3B8" }} />
                                </div>
                                <button className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 13 }} onClick={() => showToast("Profile updated successfully", "#10B981")}>Save Profile</button>
                            </div>
                            {/* Password change */}
                            <div>
                                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A", marginBottom: 14 }}>Change Password</div>
                                {[["Current Password", "current"], ["New Password", "newpw"], ["Confirm New Password", "confirm"]].map(([l, k]) => (
                                    <div key={k} style={{ marginBottom: 12 }}>
                                        <label style={{ fontSize: 12, color: "#64748B", fontWeight: 500, display: "block", marginBottom: 5 }}>{l}</label>
                                        <input className="inp" type="password" value={pwForm[k]} onChange={e => setPwForm(p => ({ ...p, [k]: e.target.value }))} placeholder={l} />
                                    </div>
                                ))}
                                <div style={{ background: "#F8FAFC", borderRadius: 8, padding: "12px 14px", marginBottom: 16 }}>
                                    <div style={{ fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>Password Requirements:</div>
                                    {["At least 8 characters", "One uppercase letter", "One number", "One special character"].map((r, i) => (
                                        <div key={i} style={{ fontSize: 11, color: "#64748B", marginBottom: 3 }}>✓ {r}</div>
                                    ))}
                                </div>
                                <button className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 13 }}
                                    onClick={() => {
                                        if (!pwForm.current || !pwForm.newpw) { showToast("All password fields are required", "#EF4444"); return; }
                                        if (pwForm.newpw !== pwForm.confirm) { showToast("New passwords do not match", "#EF4444"); return; }
                                        setPwForm({ current: "", newpw: "", confirm: "" });
                                        showToast("Password changed successfully", "#10B981");
                                    }}>Update Password</button>

                                <div style={{ marginTop: 24, borderTop: "1px solid #F1F5F9", paddingTop: 20 }}>
                                    <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 14, color: "#0D1B2A", marginBottom: 14 }}>Forgot Password Flow</div>
                                    <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 8, padding: "14px 16px", fontSize: 12, color: "#166534", lineHeight: 1.8 }}>
                                        <strong>How it works:</strong><br />
                                        1. Click "Send Reset Link" below.<br />
                                        2. An OTP + reset link is emailed to your registered email.<br />
                                        3. OTP expires in 10 minutes.<br />
                                        4. After verification, set a new password.<br />
                                        5. All active sessions are invalidated.
                                    </div>
                                    <button className="btn-secondary" style={{ marginTop: 12, width: "100%", justifyContent: "center", fontSize: 12 }}
                                        onClick={() => showToast("Password reset link sent to " + profile.email, "#3B82F6")}>
                                        📧 Send Reset Link to My Email
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── Tab 4: System Config ── */}
                {activeTab === 4 && (
                    <div style={{ padding: "24px" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                            {[
                                { title: "OTP Configuration", icon: "&#128274;", fields: [["OTP Validity (minutes)", "10"], ["Max OTP attempts", "3"], ["Resend cooldown (seconds)", "60"]] },
                                { title: "Link Expiry", icon: "&#9201;", fields: [["Review link expiry (days)", "30"], ["Reactivation window (days)", "7"], ["OTP link expiry (minutes)", "10"]] },
                                { title: "Email Configuration", icon: "&#128231;", fields: [["SMTP / Service", "SendGrid"], ["Sender name", "Dolluz Corp"], ["Reply-to", "admin@dolluz.com"]] },
                                { title: "Branding", icon: "&#127912;", fields: [["Company name", "Dolluz Corp"], ["Portal title", "EPR Portal"], ["Primary colour", "#E8520A"]] },
                            ].map((s, i) => (
                                <div key={i} className="card" style={{ padding: "22px 24px" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                                        <span style={{ fontSize: 20 }} dangerouslySetInnerHTML={{ __html: s.icon }} />
                                        <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: 15, color: "#0D1B2A" }}>{s.title}</span>
                                    </div>
                                    {s.fields.map(([l, v], j) => (
                                        <div key={j} style={{ marginBottom: 14 }}>
                                            <label style={{ fontSize: 12, color: "#64748B", fontWeight: 500, display: "block", marginBottom: 5 }}>{l}</label>
                                            <input defaultValue={v} />
                                        </div>
                                    ))}
                                    <button className="btn-primary" style={{ marginTop: 4, width: "100%", justifyContent: "center" }}
                                        onClick={() => showToast(s.title + " saved", "#10B981")}>Save</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            {toast && (
                <div className="pop" style={{
                    position: "fixed", bottom: 24, right: 24, background: typeof toast === "object" ? toast.color : "#0D1B2A",
                    color: "#fff", padding: "12px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600,
                    boxShadow: "0 8px 24px rgba(0,0,0,.25)", zIndex: 999
                }}>
                    ✓ {typeof toast === "object" ? toast.msg : toast}
                </div>
            )}
        </div>
    );
};

export default Settings;