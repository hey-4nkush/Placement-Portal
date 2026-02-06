import "../dashboard.css";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ role, children }) {
  return (
    <div className="dashboard-container">
      <Sidebar role={role} />
      <div className="dashboard-main">
        <Topbar role={role} />
        <div className="dashboard-body">{children}</div>
      </div>
    </div>
  );
}
