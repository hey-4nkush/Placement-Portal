import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";

import AdminLogin from "./pages/AdminLogin";
import CompanyLogin from "./pages/CompanyLogin";
import CompanyRegister from "./pages/CompanyRegister";
import StudentLogin from "./pages/StudentLogin";
import StudentRegister from "./pages/StudentRegister";

// Dashboards
import AdminDashboard from "./pages/dashboard/admin/AdminDashboard";
import CompanyDashboard from "./pages/dashboard/company/CompanyDashboard";
import StudentDashboard from "./pages/dashboard/student/StudentDashboard";
// Charts (shared layout + PlacementChart)
import Layout from "./pages/dashboard/common/Layout";
import PlacementChart from "./pages/dashboard/charts/PlacementChart";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/charts" element={<Layout role="Admin"><PlacementChart /></Layout>} />

        {/* Company */}
        <Route path="/company/login" element={<CompanyLogin />} />
        <Route path="/company/register" element={<CompanyRegister />} />
        <Route path="/company/dashboard" element={<CompanyDashboard />} />
        <Route path="/company/charts" element={<Layout role="Company"><PlacementChart /></Layout>} />

        {/* Student */}
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/register" element={<StudentRegister />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/charts" element={<Layout role="Student"><PlacementChart /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
