const NAV_ITEMS = [
    { id: "dashboard", icon: "&#9635;", label: "Dashboard" },
    { id: "clients", icon: "&#127962;", label: "Client Configuration" },
    { id: "resources", icon: "&#128101;", label: "Allocation & Leakage" },
    { id: "employees", icon: "&#128100;", label: "Employee Database" },
    { id: "reviews", icon: "&#128203;", label: "Review Management" },
    { id: "scoring", icon: "&#128202;", label: "Scoring & Hikes" },
    { id: "scheduler", icon: "&#128197;", label: "Cycle Scheduler" },
    { id: "reports", icon: "&#128200;", label: "Reports" },
    { id: "settings", icon: "&#9881;", label: "Settings" },
];

const Sidebar = ({ active, setActive, leakageCount, reviewCount }) => (
    <div style={{
        width: 236, minHeight: "100vh", background: "#0D1B2A", display: "flex", flexDirection: "column",
        position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 50, padding: "0 12px",
        boxShadow: "4px 0 24px rgba(0,0,0,.18)"
    }}>
        <div style={{ padding: "24px 8px 20px", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
            <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: 20, color: "#fff", letterSpacing: -0.5 }}>
                Dolluz<span style={{ color: "#E8520A" }}>.</span>
            </div>
            <div style={{ fontSize: 10.5, color: "#4A6FA5", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginTop: 2 }}>EPR Portal</div>
        </div>
        <nav style={{ flex: 1, padding: "16px 0", display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ fontSize: 10, color: "#4A6FA5", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", padding: "4px 14px 8px" }}>Main Menu</div>
            {NAV_ITEMS.slice(0, 7).map(n => (
                <div key={n.id} className={`sidebar-item${active === n.id ? " active" : ""}`} onClick={() => setActive(n.id)}>
                    <span style={{ fontSize: 15 }} dangerouslySetInnerHTML={{ __html: n.icon }} />
                    <span style={{ flex: 1 }}>{n.label}</span>
                    {n.id === "reviews" && reviewCount > 0 && <span style={{ background: "#E8520A", color: "#fff", borderRadius: 100, fontSize: 10, fontWeight: 700, padding: "2px 7px" }}>{reviewCount}</span>}
                    {n.id === "resources" && leakageCount > 0 && <span style={{ background: "#EF4444", color: "#fff", borderRadius: 100, fontSize: 10, fontWeight: 700, padding: "2px 7px" }}>!{leakageCount}</span>}
                </div>
            ))}
            <div style={{ fontSize: 10, color: "#4A6FA5", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", padding: "12px 14px 8px" }}>Analytics</div>
            {NAV_ITEMS.slice(7).map(n => (
                <div key={n.id} className={`sidebar-item${active === n.id ? " active" : ""}`} onClick={() => setActive(n.id)}>
                    <span style={{ fontSize: 15 }} dangerouslySetInnerHTML={{ __html: n.icon }} />
                    <span>{n.label}</span>
                </div>
            ))}
        </nav>
        <div style={{ padding: "16px 8px", borderTop: "1px solid rgba(255,255,255,.07)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px", borderRadius: 10, cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.06)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <div style={{
                    width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#E8520A,#FF8C5A)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#fff", flexShrink: 0
                }}>S</div>
                <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Super Admin</div>
                    <div style={{ fontSize: 11, color: "#4A6FA5" }}>CEO · Dolluz Corp</div>
                </div>
                <div style={{ marginLeft: "auto", fontSize: 14, color: "#4A6FA5" }}>&#8942;</div>
            </div>
        </div>
    </div>
);

export default Sidebar;