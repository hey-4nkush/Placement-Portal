import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserGraduate, FaArrowLeft } from "react-icons/fa";

const nameRegex = /^[A-Za-z ]{2,40}$/;
const sicRegex = /^[A-Za-z0-9]{5,15}$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

export default function StudentRegister() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [sic, setSic] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!nameRegex.test(name.trim()))
      newErrors.name = "Name only letters (min 2 chars)";

    if (!sicRegex.test(sic.trim()))
      newErrors.sic = "SIC must be 5-15 chars (letters/numbers)";

    if (!passwordRegex.test(password))
      newErrors.password =
        "Password: 8+ chars, 1 upper, 1 lower, 1 number, 1 special";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!validate()) return;

    alert(`✅ Student Registered\nName: ${name}\nSIC: ${sic}`);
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
              style={{ background: "#ffc107", color: "#111" }}
            >
              <FaUserGraduate />
            </div>

            <div>
              <h2 className="auth-title">Student Register</h2>
              <p className="auth-subtitle">Create student account</p>
            </div>
          </div>

          <form className="auth-form" onSubmit={handleRegister}>
            <div>
              <div className="auth-label">Full Name</div>
              <input
                className="auth-input"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && (
                <div style={{ color: "red", fontSize: 12 }}>{errors.name}</div>
              )}
            </div>

            <div>
              <div className="auth-label">SIC</div>
              <input
                className="auth-input"
                placeholder="Enter SIC"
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
              Register
            </button>

            <button
              type="button"
              className="auth-btn-outline"
              onClick={() => navigate("/student/login")}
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
