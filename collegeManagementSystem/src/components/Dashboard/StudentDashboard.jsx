import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const stats = [
    { label: "CGPA", value: user.cgpa, icon: "⭐", color: "#f5a623" },
    { label: "Attendance", value: `${user.attendance}%`, icon: "📅", color: "#2ecc71" },
    { label: "Semester", value: user.semester, icon: "📚", color: "#3498db" },
    { label: "Subjects", value: user.subjects.length, icon: "📖", color: "#e94560" },
  ];

  return (
    <div className="dashboard">
      <nav className="dash-nav">
        <div className="nav-brand">🎓 EduPortal</div>
        <div className="nav-user">
          <div className="user-avatar">
            {user.name.charAt(0)}
          </div>
          <span>{user.name}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="dash-content">
        <div className="profile-header">
          <div className="profile-avatar-large">{user.name.charAt(0)}</div>
          <div className="profile-info">
            <span className="role-badge student-badge">🎒 Student</span>
            <h1>{user.name}</h1>
            <p>{user.rollNo} · {user.branch}</p>
            <p>{user.email} · {user.phone}</p>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-icon" style={{ background: s.color + "20", color: s.color }}>
                {s.icon}
              </div>
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="section-grid">
          <div className="info-card">
            <h3>📚 Enrolled Subjects</h3>
            <ul className="subject-list">
              {user.subjects.map((sub, i) => (
                <li key={i}>
                  <span className="subject-num">{i + 1}</span>
                  {sub}
                </li>
              ))}
            </ul>
          </div>

          <div className="info-card">
            <h3>🗓️ Attendance Overview</h3>
            <div className="attendance-bar-wrap">
              <div className="attendance-label">
                <span>Overall Attendance</span>
                <strong>{user.attendance}%</strong>
              </div>
              <div className="attendance-bar">
                <div
                  className="attendance-fill"
                  style={{
                    width: `${user.attendance}%`,
                    background: user.attendance >= 75 ? "#2ecc71" : "#e94560"
                  }}
                />
              </div>
              <p className="attendance-note">
                {user.attendance >= 75
                  ? "✅ You meet the minimum 75% requirement"
                  : "⚠️ Below minimum attendance requirement"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}