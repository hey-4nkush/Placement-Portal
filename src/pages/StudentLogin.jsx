import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserGraduate, FaArrowLeft } from "react-icons/fa";

const sicRegex = /^[A-Za-z0-9]{5,15}$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

export default function StudentLogin() {
  const navigate = useNavigate();

  const [sic, setSic] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!sicRegex.test(sic.trim()))
      newErrors.sic = "Invalid SIC (5-15 chars, letters/numbers)";

    if (!passwordRegex.test(password))
      newErrors.password = "Invalid password format";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validate()) return;

    alert(`✅ Student Logged In\nSIC: ${sic}`);
    navigate("/student/dashboard");
  };

  return (
    <div className="auth-wrapper">
      <video autoPlay muted loop className="auth-bg-video">
        <source src="/placement-bg.mp4" type="video/mp4" />
      </video>

      <div className="auth-overlay"></div>

      <div className="auth-content">
        <div className="auth-card">
          <div className="auth-top">
            <div
              className="auth-icon"
              style={{ background: "#ffc107", color: "#111" }}
            >
              <FaUserGraduate />
            </div>

            <div>
              <h2 className="auth-title">Student Login</h2>
              <p className="auth-subtitle">Login using SIC / Roll</p>
            </div>
          </div>

          <form className="auth-form" onSubmit={handleLogin}>
            <div>
              <div className="auth-label">SIC / Roll</div>
              <input
                className="auth-input"
                placeholder="Enter SIC / Roll"
                value={sic}
                onChange={(e) => setSic(e.target.value)}
              />
              {errors.sic && (
                <div style={{ color: "red", fontSize: 12 }}>{errors.sic}</div>
              )}
            </div>

            <div>
              <div className="auth-label">Password</div>
              <input
                className="auth-input"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && (
                <div style={{ color: "red", fontSize: 12 }}>
                  {errors.password}
                </div>
              )}
            </div>

            <button
              className="auth-btn"
              style={{ background: "#ffc107", color: "#111" }}
            >
              Login
            </button>

            <div className="auth-row">
              <button
                type="button"
                className="auth-btn-outline"
                onClick={() => navigate("/student/register")}
              >
                Register
              </button>

              <button
                type="button"
                className="auth-btn-outline"
                onClick={() => navigate("/")}
              >
                <FaArrowLeft style={{ marginRight: 8 }} />
                Home
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
