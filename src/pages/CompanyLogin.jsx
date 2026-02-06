import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBuilding, FaArrowLeft } from "react-icons/fa";

// ✅ Only Email Regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

export default function CompanyLogin() {
  const navigate = useNavigate();

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    // ✅ Email validation only
    if (!emailRegex.test(loginId.trim())) {
      newErrors.loginId = "Enter proper email id (example: abc@gmail.com)";
    }

    if (!passwordRegex.test(password)) {
      newErrors.password =
        "Password must be 8+ chars, 1 upper, 1 lower, 1 number, 1 special";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validate()) return;

    alert(`✅ Company Logged In\nEmail: ${loginId}`);
    navigate("/company/dashboard");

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
              style={{ background: "#4caf50", color: "#fff" }}
            >
              <FaBuilding />
            </div>

            <div>
              <h2 className="auth-title">Company Login</h2>
              <p className="auth-subtitle">Login using Company Email</p>
            </div>
          </div>

          <form className="auth-form" onSubmit={handleLogin}>
            <div>
              <div className="auth-label">Company Email</div>
              <input
                className="auth-input"
                placeholder="Enter Company Email"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
              />
              {errors.loginId && (
                <div style={{ color: "red", fontSize: 12 }}>
                  {errors.loginId}
                </div>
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
              style={{ background: "#4caf50", color: "#fff" }}
            >
              Login
            </button>

            <div className="auth-row">
              <button
                type="button"
                className="auth-btn-outline"
                onClick={() => navigate("/company/register")}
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
