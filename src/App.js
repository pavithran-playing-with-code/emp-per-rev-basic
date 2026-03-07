import { useState } from "react";
import { FontLink } from "./components/shared/UIComponents";
import Sidebar from "./components/shared/Sidebar";
import Dashboard from "./pages/Dashboard";
import ClientConfig from "./pages/ClientConfig";
import AllocationPage from "./pages/AllocationPage";
import EmployeeDatabase from "./pages/EmployeeDatabase";
import Reviews from "./pages/Reviews";
import Scoring from "./pages/Scoring";
import Scheduler, { NewCycleModal } from "./pages/Scheduler";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import { CLIENTS_INIT } from "./data/clients";
import { EMPLOYEES_INIT } from "./data/employees";
import { CYCLES_INIT } from "./data/cycles";
import { gapPct } from "./utils/helpers";
import { REVIEWS_DATA } from "./data/reviews";
import { buildNotifications } from "./utils/notifications";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [clients, setClients] = useState(CLIENTS_INIT);
  const [employees, setEmployees] = useState(EMPLOYEES_INIT);
  const [cycles, setCycles] = useState(CYCLES_INIT);
  const [showNewCycle, setShowNewCycle] = useState(false);

  const leakageCount = employees.filter(e => gapPct(e) > 0).length;
  const reviewCount = REVIEWS_DATA.filter(r => ["Pending", "Email Sent", "In Progress", "Overdue"].includes(r.status)).length;
  const notifications = buildNotifications(employees, cycles);

  const handleAddCycle = nc => {
    setCycles(p => [...p, nc]);
    setShowNewCycle(false);
    setPage("scheduler");
  };

  const topBarProps = {
    onNewCycle: () => setShowNewCycle(true),
    notifications,
    setPage,
  };

  const pages = {
    dashboard: <Dashboard employees={employees} setPage={setPage} topBarProps={topBarProps} />,
    clients: <ClientConfig clients={clients} setClients={setClients} employees={employees} topBarProps={topBarProps} />,
    resources: <AllocationPage clients={clients} employees={employees} setEmployees={setEmployees} topBarProps={topBarProps} />,
    employees: <EmployeeDatabase topBarProps={topBarProps} />,
    reviews: <Reviews topBarProps={topBarProps} />,
    scoring: <Scoring topBarProps={topBarProps} />,
    scheduler: <Scheduler employees={employees} cycles={cycles} setCycles={setCycles} topBarProps={topBarProps} />,
    reports: <Reports topBarProps={topBarProps} employees={employees} />,
    settings: <Settings topBarProps={topBarProps} />,
  };

  return (
    <>
      <FontLink />
      <div style={{ display: "flex", minHeight: "100vh", background: "#F0F4F8" }}>
        <Sidebar active={page} setActive={setPage} leakageCount={leakageCount} reviewCount={reviewCount} />
        <main style={{ marginLeft: 236, flex: 1, padding: "28px 32px", minHeight: "100vh" }}>
          {pages[page]}
        </main>
      </div>

      {showNewCycle && (
        <NewCycleModal
          onAdd={handleAddCycle}
          onClose={() => setShowNewCycle(false)}
          existing={cycles}
        />
      )}
    </>
  );
}