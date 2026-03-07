import { BrowserRouter, Routes, Route } from "react-router-dom";
import Portal from "./pages/Portal";
import StakeholderForm from "./pages/StakeholderForm";
import EmailTemplates from "./pages/EmailTemplates";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main admin portal */}
        <Route path="/" element={<Portal />} />

        {/* External stakeholder review form — accessed via unique token link */}
        <Route path="/review/:token" element={<StakeholderForm />} />

        {/* Email template previewer */}
        <Route path="/email-templates" element={<EmailTemplates />} />
      </Routes>
    </BrowserRouter>
  );
}
