import { useState, useEffect } from 'react';
import './DataManagement.css';

export default function DataManagement() {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState('user');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [studentsFile, setStudentsFile] = useState(null);
  const [teachersFile, setTeachersFile] = useState(null);
  const [studentSearch, setStudentSearch] = useState('');
  const [teacherSearch, setTeacherSearch] = useState('');

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'student',
    name: '',
    email: '',
    phone: '',
    userId: '',
    rollNo: '',
    branch: 'Computer Science',
    semester: '1',
    subjects: '',
    employeeId: '',
    department: 'Computer Science',
    designation: '',
    experience: '0',
  });

  const branches = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical'];

  // Fetch all data
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/data', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await response.json();
      setUsers(data.users || []);
      setStudents(data.students || []);
      setTeachers(data.teachers || []);
      setError('');
    } catch (err) {
      setError('Failed to fetch data');
    }
  };

  const handleStudentsFileChange = (e) => {
    setStudentsFile(e.target.files[0] || null);
  };

  const handleTeachersFileChange = (e) => {
    setTeachersFile(e.target.files[0] || null);
  };

  const uploadFile = async (file, url) => {
    if (!file) return { ok: false, message: 'No file selected' };
    try {
      const token = localStorage.getItem('token');
      const form = new FormData();
      form.append('file', file);
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: form,
      });
      const data = await res.json();
      return { ok: res.ok, data };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  };

  const handleUploadStudents = async () => {
    setLoading(true); setError(''); setMessage('');
    const result = await uploadFile(studentsFile, 'http://localhost:5000/api/admin/upload/students');
    if (!result.ok) setError(result.message || (result.data && result.data.message) || 'Upload failed');
    else { setMessage('Students upload processed'); fetchAllData(); }
    setLoading(false);
  };

  const handleUploadTeachers = async () => {
    setLoading(true); setError(''); setMessage('');
    const result = await uploadFile(teachersFile, 'http://localhost:5000/api/admin/upload/teachers');
    if (!result.ok) setError(result.message || (result.data && result.data.message) || 'Upload failed');
    else { setMessage('Teachers upload processed'); fetchAllData(); }
    setLoading(false);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/admin/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          role: formData.role,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to register user');
      }

      setMessage('User registered successfully!');
      setFormData({
        username: '',
        password: '',
        role: 'student',
        name: '',
        email: '',
        phone: '',
        userId: '',
        rollNo: '',
        branch: 'Computer Science',
        semester: '1',
        subjects: '',
        employeeId: '',
        department: 'Computer Science',
        designation: '',
        experience: '0',
      });
      setShowForm(false);
      fetchAllData();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudentProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/student/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: formData.userId,
          rollNo: formData.rollNo,
          branch: formData.branch,
          semester: formData.semester,
          subjects: formData.subjects.split(',').map(s => s.trim()).filter(s => s),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to add student profile');
      }

      setMessage('Student profile added successfully!');
      setFormData(prev => ({
        ...prev,
        userId: '',
        rollNo: '',
        branch: 'Computer Science',
        semester: '1',
        subjects: '',
      }));
      setShowForm(false);
      fetchAllData();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTeacherProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/teacher/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: formData.userId,
          employeeId: formData.employeeId,
          department: formData.department,
          designation: formData.designation,
          subjects: formData.subjects.split(',').map(s => s.trim()).filter(s => s),
          experience: formData.experience,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to add teacher profile');
      }

      setMessage('Teacher profile added successfully!');
      setFormData(prev => ({
        ...prev,
        userId: '',
        employeeId: '',
        department: 'Computer Science',
        designation: '',
        subjects: '',
        experience: '0',
      }));
      setShowForm(false);
      fetchAllData();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error('Failed to delete user');
      }

      setMessage('User deleted successfully!');
      fetchAllData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="data-management">
      <h1>Data Management</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`tab ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          Students
        </button>
        <button
          className={`tab ${activeTab === 'teachers' ? 'active' : ''}`}
          onClick={() => setActiveTab('teachers')}
        >
          Teachers
        </button>
      </div>

      {activeTab === 'users' && (
        <div className="tab-content">
          <button
            className="btn-primary"
            onClick={() => {
              setFormType('user');
              setShowForm(!showForm);
            }}
          >
            {showForm ? 'Cancel' : 'Add New User'}
          </button>

          {showForm && formType === 'user' && (
            <form onSubmit={handleAddUser} className="form">
              <div className="form-group">
                <label>Username *</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Role *</label>
                <select name="role" value={formData.role} onChange={handleFormChange}>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormChange}
                />
              </div>
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? 'Adding...' : 'Add User'}
              </button>
            </form>
          )}

          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user._id}</td>
                    <td>{user.username}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td><span className={`badge badge-${user.role}`}>{user.role}</span></td>
                    <td>{user.phone}</td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteUser(user._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'students' && (
        <div className="tab-content">
          <div className="upload-row">
            <input type="file" accept=".xlsx,.xls,.csv,.pdf" onChange={handleStudentsFileChange} />
            <button className="btn-primary" onClick={handleUploadStudents} disabled={loading}>{loading ? 'Uploading...' : 'Upload Students File'}</button>
            <input className="search-input" placeholder="Search by name or roll number" value={studentSearch} onChange={e => setStudentSearch(e.target.value)} />
          </div>
          <button
            className="btn-primary"
            onClick={() => {
              setFormType('student');
              setShowForm(!showForm);
            }}
          >
            {showForm ? 'Cancel' : 'Add Student Profile'}
          </button>

          {showForm && formType === 'student' && (
            <form onSubmit={handleAddStudentProfile} className="form">
              <div className="form-group">
                <label>User ID *</label>
                <select name="userId" value={formData.userId} onChange={handleFormChange} required>
                  <option value="">Select a user</option>
                  {users.filter(u => u.role === 'student').map(user => (
                    <option key={user._id} value={user._id}>
                      {user.name} ({user.username})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Roll Number *</label>
                <input
                  type="text"
                  name="rollNo"
                  value={formData.rollNo}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Branch *</label>
                <select name="branch" value={formData.branch} onChange={handleFormChange}>
                  {branches.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Semester *</label>
                <input
                  type="number"
                  name="semester"
                  value={formData.semester}
                  onChange={handleFormChange}
                  min="1"
                  max="8"
                  required
                />
              </div>
              <div className="form-group">
                <label>Subjects (comma-separated)</label>
                <textarea
                  name="subjects"
                  value={formData.subjects}
                  onChange={handleFormChange}
                  placeholder="e.g., Data Structures, DBMS, Algorithms"
                />
              </div>
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? 'Adding...' : 'Add Student Profile'}
              </button>
            </form>
          )}

          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Roll No</th>
                  <th>Branch</th>
                  <th>Semester</th>
                  <th>CGPA</th>
                  <th>Attendance</th>
                  <th>Subjects</th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  const list = students.map(s => ({
                    ...s,
                    name: (users.find(u => u._id === s.userId) || {}).name || ''
                  }));
                  return list
                    .filter(s => {
                      const q = studentSearch.trim().toLowerCase();
                      if (!q) return true;
                      return (s.name && s.name.toLowerCase().includes(q)) || (s.rollNo && String(s.rollNo).toLowerCase().includes(q));
                    })
                    .map(student => (
                      <tr key={student._id}>
                        <td>{student._id}</td>
                        <td>{student.name}</td>
                        <td>{student.rollNo}</td>
                        <td>{student.branch}</td>
                        <td>{student.semester}</td>
                        <td>{student.cgpa}</td>
                        <td>{student.attendance}%</td>
                        <td>{(student.subjects || []).join(', ')}</td>
                      </tr>
                    ));
                })()}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'teachers' && (
        <div className="tab-content">
          <button
            className="btn-primary"
            onClick={() => {
              setFormType('teacher');
              setShowForm(!showForm);
            }}
          >
            {showForm ? 'Cancel' : 'Add Teacher Profile'}
          </button>

          {showForm && formType === 'teacher' && (
            <form onSubmit={handleAddTeacherProfile} className="form">
              <div className="form-group">
                <label>User ID *</label>
                <select name="userId" value={formData.userId} onChange={handleFormChange} required>
                  <option value="">Select a user</option>
                  {users.filter(u => u.role === 'teacher').map(user => (
                    <option key={user._id} value={user._id}>
                      {user.name} ({user.username})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Employee ID *</label>
                <input
                  type="text"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Department *</label>
                <select name="department" value={formData.department} onChange={handleFormChange}>
                  {branches.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Designation *</label>
                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Subjects (comma-separated)</label>
                <textarea
                  name="subjects"
                  value={formData.subjects}
                  onChange={handleFormChange}
                  placeholder="e.g., Data Structures, Algorithms"
                />
              </div>
              <div className="form-group">
                <label>Experience (years) *</label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleFormChange}
                  min="0"
                  required
                />
              </div>
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? 'Adding...' : 'Add Teacher Profile'}
              </button>
            </form>
          )}

          <div className="upload-row">
            <input type="file" accept=".xlsx,.xls,.csv,.pdf" onChange={handleTeachersFileChange} />
            <button className="btn-primary" onClick={handleUploadTeachers} disabled={loading}>{loading ? 'Uploading...' : 'Upload Teachers File'}</button>
            <input className="search-input" placeholder="Search by name or employee id" value={teacherSearch} onChange={e => setTeacherSearch(e.target.value)} />
          </div>

          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Employee ID</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Experience</th>
                  <th>Subjects</th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  const list = teachers.map(t => ({
                    ...t,
                    name: (users.find(u => u._id === t.userId) || {}).name || ''
                  }));
                  return list
                    .filter(t => {
                      const q = teacherSearch.trim().toLowerCase();
                      if (!q) return true;
                      return (t.name && t.name.toLowerCase().includes(q)) || (t.employeeId && String(t.employeeId).toLowerCase().includes(q));
                    })
                    .map(teacher => (
                      <tr key={teacher._id}>
                        <td>{teacher._id}</td>
                        <td>{teacher.name}</td>
                        <td>{teacher.employeeId}</td>
                        <td>{teacher.department}</td>
                        <td>{teacher.designation}</td>
                        <td>{teacher.experience} years</td>
                        <td>{(teacher.subjects || []).join(', ')}</td>
                      </tr>
                    ));
                })()}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
