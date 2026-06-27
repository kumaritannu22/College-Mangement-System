import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function TeacherDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const stats = [
    { label: "Experience", value: user.experience, icon: "🏆", color: "#f5a623" },
    { label: "Subjects", value: user.subjects.length, icon: "📚", color: "#3498db" },
    { label: "Today's Classes", value: user.classesToday, icon: "📅", color: "#2ecc71" },
    { label: "Employee ID", value: user.employeeId, icon: "🪪", color: "#e94560" },
  ];

  return (
    <div className="dashboard">
      <nav className="dash-nav">
        <div className="nav-brand">🎓 EduPortal</div>
        <div className="nav-user">
          <div className="user-avatar teacher-avatar">{user.name.charAt(0)}</div>
          <span>{user.name}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="dash-content">
        <div className="profile-header">
          <div className="profile-avatar-large teacher-av">{user.name.charAt(0)}</div>
          <div className="profile-info">
            <span className="role-badge teacher-badge">👨‍🏫 Teacher</span>
            <h1>{user.name}</h1>
            <p>{user.designation} · {user.department}</p>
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
            <h3>📖 Subjects Teaching</h3>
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
            <h3>👤 Professional Info</h3>
            <div className="info-rows">
              <div className="info-row">
                <span>Department</span>
                <strong>{user.department}</strong>
              </div>
              <div className="info-row">
                <span>Designation</span>
                <strong>{user.designation}</strong>
              </div>
              <div className="info-row">
                <span>Experience</span>
                <strong>{user.experience}</strong>
              </div>
              <div className="info-row">
                <span>Employee ID</span>
                <strong>{user.employeeId}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}