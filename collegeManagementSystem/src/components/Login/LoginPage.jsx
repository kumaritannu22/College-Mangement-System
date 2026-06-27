import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./LoginPage.css";

export default function LoginPage() {
  const [role, setRole] = useState("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userData = await login(username, password, role);
      navigate(role === "student" ? "/student-dashboard" : "/teacher-dashboard");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="circle c1" />
        <div className="circle c2" />
        <div className="circle c3" />
      </div>

      <div className="login-container">
        <div className="login-brand">
          <div className="brand-icon">🎓</div>
          <h1>EduPortal</h1>
          <p>College Management System</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="role-selector">
            <button
              type="button"
              className={`role-btn ${role === "student" ? "active" : ""}`}
              onClick={() => { setRole("student"); setError(""); }}
            >
              <span>🎒</span> Student
            </button>
            <button
              type="button"
              className={`role-btn ${role === "teacher" ? "active" : ""}`}
              onClick={() => { setRole("teacher"); setError(""); }}
            >
              <span>👨‍🏫</span> Teacher
            </button>
          </div>

          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder={role === "student" ? "e.g. john_student" : "e.g. prof_sharma"}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="error-msg">⚠️ {error}</div>}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? <span className="spinner" /> : "Login →"}
          </button>

          <div className="demo-hint">
            <p>Demo Credentials:</p>
            {role === "student" ? (
              <code>john_student / pass123</code>
            ) : (
              <code>prof_sharma / teach123</code>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
