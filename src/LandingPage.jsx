import "./App.css";
import { useNavigate } from "react-router-dom";
import { FaUserShield, FaBuilding, FaUserGraduate } from "react-icons/fa";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="video-wrapper">
      {/* ✅ Background Video */}
      <video autoPlay muted loop className="bg-video">
        <source src="/placement-bg.mp4" type="video/mp4" />
        Your browser does not support HTML5 video.
      </video>

      {/* ✅ Dark Overlay */}
      <div className="overlay"></div>

      <div className="landing-content fade-in">
        <h1 className="landing-title">
          Welcome to the <span className="gradient-text">Placement Portal</span>
        </h1>

        <p className="landing-subtitle">
          A centralized platform for managing campus recruitment activities
        </p>

        <div className="portal-cards">
          {/* Admin Card */}
          <div className="portal-card hover-card">
            <div className="card-icon admin-icon">
              <FaUserShield />
            </div>

            <h3>Admin</h3>
            <p>Institute Placement Cell</p>

            <button
              className="portal-btn admin-btn"
              onClick={() => navigate("/admin/login")}
            >
              Admin Login →
            </button>
          </div>

          {/* Company Card */}
          <div className="portal-card hover-card">
            <div className="card-icon company-icon">
              <FaBuilding />
            </div>

            <h3>Company</h3>
            <p>Recruiting Organizations</p>

            <button
              className="portal-btn company-btn"
              onClick={() => navigate("/company/login")}
            >
              Company Login →
            </button>

            <button
              className="portal-btn outline-btn"
              onClick={() => navigate("/company/register")}
            >
              Company Register
            </button>
          </div>

          {/* Student Card */}
          <div className="portal-card hover-card">
            <div className="card-icon student-icon">
              <FaUserGraduate />
            </div>

            <h3>Student</h3>
            <p>Placement Applicants</p>

            <button
              className="portal-btn student-btn"
              onClick={() => navigate("/student/login")}
            >
              Student Login →
            </button>

            <button
              className="portal-btn outline-btn student-outline"
              onClick={() => navigate("/student/register")}
            >
              Student Register
            </button>
          </div>
        </div>

        <p className="footer-text">© 2026 Institute Placement Portal</p>
      </div>
    </div>
  );
};

export default LandingPage;
