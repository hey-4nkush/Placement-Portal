import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserShield, FaArrowLeft } from "react-icons/fa";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!emailRegex.test(email.trim())) {
      newErrors.email = "Invalid Email (example: admin@example.com)";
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

    alert(`✅ Admin Logged In\nEmail: ${email}`);
    navigate("/admin/dashboard");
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
              style={{ background: "#2196f3", color: "#fff" }}
            >
              <FaUserShield />
            </div>

            <div>
              <h2 className="auth-title">Admin Login</h2>
              <p className="auth-subtitle">Login using Admin Email</p>
            </div>
          </div>

          <form className="auth-form" onSubmit={handleLogin}>
            <div>
              <div className="auth-label">Admin Email</div>
              <input
                className="auth-input"
                placeholder="Enter Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <div style={{ color: "red", fontSize: 12 }}>
                  {errors.email}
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
              style={{ background: "#2196f3", color: "#fff" }}
            >
              Login
            </button>

            <div className="auth-row">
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
