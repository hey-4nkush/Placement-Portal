import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUserGraduate,
  FaBuilding,
  FaChartLine,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Sidebar({ role }) {
  const navigate = useNavigate();

  const goHome = () => {
    if (role === "Admin") navigate("/admin/dashboard");
    if (role === "Company") navigate("/company/dashboard");
    if (role === "Student") navigate("/student/dashboard");
  };

  return (
    <div className="sidebar">
      <h2 className="logo">{role}</h2>

      <ul>
        <li onClick={goHome}>
          <FaHome /> Home
        </li>

        {role === "Admin" && (
          <>
            <li>
              <FaUserGraduate /> Manage Students
            </li>
            <li>
              <FaBuilding /> Manage Companies
            </li>
          </>
        )}

        {role === "Company" && (
          <>
            <li>
              <FaUserGraduate /> Applicants
            </li>
            <li>
              <FaBuilding /> Post Job
            </li>
          </>
        )}

        {role === "Student" && (
          <>
            <li>
              <FaBuilding /> Apply Jobs
            </li>
            <li>
              <FaUserGraduate /> Profile
            </li>
          </>
        )}

        <li
          onClick={() => {
            if (role === "Admin") navigate("/admin/charts");
            if (role === "Company") navigate("/company/charts");
            if (role === "Student") navigate("/student/charts");
          }}
        >
          <FaChartLine /> Charts
        </li>

        <li onClick={() => navigate("/")}>
          <FaSignOutAlt /> Logout
        </li>
      </ul>
    </div>
  );
}
