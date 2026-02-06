import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBuilding, FaArrowLeft } from "react-icons/fa";

const companyRegex = /^[A-Za-z0-9 .&-]{2,60}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

export default function CompanyRegister() {
  const navigate = useNavigate();

  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!companyRegex.test(companyName.trim()))
      newErrors.companyName = "Company name invalid (min 2 chars)";

    if (!emailRegex.test(email.trim())) newErrors.email = "Invalid email";

    if (!passwordRegex.test(password))
      newErrors.password =
        "Password: 8+ chars, 1 upper, 1 lower, 1 number, 1 special";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!validate()) return;

    alert(`✅ Company Registered\n${companyName}`);
    navigate("/");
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
              <h2 className="auth-title">Company Register</h2>
              <p className="auth-subtitle">Create company account</p>
            </div>
          </div>

          <form className="auth-form" onSubmit={handleRegister}>
            <div>
              <div className="auth-label">Company Name</div>
              <input
                className="auth-input"
                placeholder="Enter company name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
              {errors.companyName && (
                <div style={{ color: "red", fontSize: 12 }}>
                  {errors.companyName}
                </div>
              )}
            </div>

            <div>
              <div className="auth-label">Email</div>
              <input
                className="auth-input"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <div style={{ color: "red", fontSize: 12 }}>{errors.email}</div>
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
              Register
            </button>

            <button
              type="button"
              className="auth-btn-outline"
              onClick={() => navigate("/company/login")}
            >
              Already have account? Login
            </button>

            <button
              type="button"
              className="auth-btn-outline"
              onClick={() => navigate("/")}
            >
              <FaArrowLeft style={{ marginRight: 8 }} />
              Back to Home
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
