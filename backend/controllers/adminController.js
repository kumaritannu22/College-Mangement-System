import fs from 'fs';
import path from 'path';
import xlsx from 'xlsx';
import User from '../models/User.js';
import Student from '../models/Student.js';
import Teacher from '../models/Teacher.js';
import { users as mockUsers, students as mockStudents, teachers as mockTeachers } from '../mockData.js';

// Register new user (DB-backed)
export const registerUser = async (req, res, next) => {
  try {
    const { username, password, role, name, email, phone } = req.body;

    if (!username || !password || !role || !name || !email) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existing = await User.findOne({ where: { username } });
    if (existing) return res.status(400).json({ message: 'Username already exists' });

    const user = await User.create({ username, password, role, name, email, phone: phone || '' });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        _id: user._id,
        username: user.username,
        role: user.role,
        name: user.name,
        email: user.email,
      }
    });
  } catch (error) {
    next(error);
  }
};

// Create student profile for a user
export const addStudentProfile = async (req, res, next) => {
  try {
    const { userId, rollNo, branch, semester, subjects } = req.body;

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const existing = await Student.findOne({ where: { userId } });
    if (existing) return res.status(400).json({ message: 'Student profile already exists for this user' });

    const newStudent = await Student.create({
      userId,
      rollNo,
      branch,
      semester: Number(semester),
      subjects: subjects || [],
    });

    // ensure user role is student
    if (user.role !== 'student') {
      user.role = 'student';
      await user.save();
    }

    res.status(201).json({ message: 'Student profile created successfully', student: newStudent.get({ plain: true }) });
  } catch (error) {
    next(error);
  }
};

// Create teacher profile for a user
export const addTeacherProfile = async (req, res, next) => {
  try {
    const { userId, employeeId, department, designation, subjects, experience } = req.body;

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const existing = await Teacher.findOne({ where: { userId } });
    if (existing) return res.status(400).json({ message: 'Teacher profile already exists for this user' });

    const newTeacher = await Teacher.create({
      userId,
      employeeId,
      department,
      designation,
      subjects: subjects || [],
      experience: Number(experience) || 0,
    });

    if (user.role !== 'teacher') {
      user.role = 'teacher';
      await user.save();
    }

    res.status(201).json({ message: 'Teacher profile created successfully', teacher: newTeacher.get({ plain: true }) });
  } catch (error) {
    next(error);
  }
};

// Get all users
export const getAllUsers = async (req, res, next) => {
  try {
    const usersInst = await User.findAll({
      attributes: ['_id', 'username', 'role', 'name', 'email', 'phone']
    });
    const users = usersInst.map(u => u.get({ plain: true }));
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// Get all data (users, students, teachers)
export const getAllData = async (req, res, next) => {
  try {
    const usersInst = await User.findAll({
      attributes: ['_id', 'username', 'role', 'name', 'email', 'phone']
    });
    const studentsInst = await Student.findAll();
    const teachersInst = await Teacher.findAll();
    
    res.json({
      users: usersInst.map(u => u.get({ plain: true })),
      students: studentsInst.map(s => s.get({ plain: true })),
      teachers: teachersInst.map(t => t.get({ plain: true }))
    });
  } catch (error) {
    next(error);
  }
};

// Delete user and associated profiles
export const deleteUser = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await Student.destroy({ where: { userId } });
    await Teacher.destroy({ where: { userId } });
    await User.destroy({ where: { _id: userId } });

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// Update user
export const updateUser = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { name, email, phone } = req.body;

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;

    await user.save();

    res.json({ message: 'User updated successfully', user: {
      _id: user._id,
      username: user.username,
      role: user.role,
      name: user.name,
      email: user.email,
      phone: user.phone,
    }});
  } catch (error) {
    next(error);
  }
};

// Upload and parse student file (Excel/CSV) or store PDF
export const uploadStudents = async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ message: 'No file uploaded' });

    const ext = path.extname(file.filename).toLowerCase();
    if (ext === '.pdf') {
      return res.json({ message: 'PDF uploaded', path: `/uploads/${file.filename}` });
    }

    // Try parsing Excel/CSV
    const workbook = xlsx.readFile(file.path);
    const sheetName = workbook.SheetNames[0];
    const rows = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    const results = { createdUsers: 0, createdProfiles: 0, skipped: 0, errors: [] };

    // SQLite is local and always connected
    const isDbConnected = true;

    for (const row of rows) {
      try {
        // Map common column names (case-insensitive)
        const username = row.username || row.Username || '';
        const name = row.name || row.Name || '';
        const email = row.email || row.Email || '';
        const phone = row.phone || row.Phone || '';
        const rollNo = row.rollNo || row.RollNo || row.roll || '';
        const branch = row.branch || row.Branch || 'Computer Science';
        const semester = row.semester || row.Semester || 1;
        const subjectsRaw = row.subjects || row.Subjects || '';

        // Ensure user
        if (isDbConnected) {
          let user = null;
          if (username) user = await User.findOne({ where: { username } });
          if (!user && email) user = await User.findOne({ where: { email } });

          if (!user) {
            const genUsername = username || (name ? name.toLowerCase().replace(/\s+/g, '_') : `student_${Date.now()}`);
            user = await User.create({ username: genUsername, password: 'changeMe123', role: 'student', name, email, phone });
            results.createdUsers++;
          }

          const existing = await Student.findOne({ where: { userId: user._id } });
          if (!existing) {
            const subjects = (typeof subjectsRaw === 'string') ? subjectsRaw.split(',').map(s => s.trim()).filter(Boolean) : (subjectsRaw || []);
            await Student.create({ userId: user._id, rollNo, branch, semester: Number(semester), subjects });
            results.createdProfiles++;
          } else {
            results.skipped++;
          }
        } else {
          // Mock-mode fallback
          let user = null;
          if (username) user = mockUsers.find(u => u.username === username);
          if (!user && email) user = mockUsers.find(u => u.email === email);
          if (!user) {
            const genUsername = username || (name ? name.toLowerCase().replace(/\s+/g, '_') : `student_${Date.now()}`);
            const newUser = {
              _id: String(Date.now()) + Math.floor(Math.random() * 1000),
              username: genUsername,
              password: 'hashed_placeholder',
              role: 'student',
              name,
              email,
              phone,
            };
            mockUsers.push(newUser);
            user = newUser;
            results.createdUsers++;
          }

          const existing = mockStudents.find(s => s.userId === user._id);
          if (!existing) {
            const subjects = (typeof subjectsRaw === 'string') ? subjectsRaw.split(',').map(s => s.trim()).filter(Boolean) : (subjectsRaw || []);
            const newStudent = {
              _id: `s_${Date.now()}_${Math.floor(Math.random()*1000)}`,
              userId: user._id,
              rollNo,
              branch,
              semester: Number(semester),
              subjects,
            };
            mockStudents.push(newStudent);
            results.createdProfiles++;
          } else results.skipped++;
        }
      } catch (err) {
        results.errors.push(err.message || String(err));
      }
    }

    // remove uploaded file after processing
    try { fs.unlinkSync(file.path); } catch (e) { /* ignore */ }

    res.json({ message: 'Students upload processed', results });
  } catch (error) {
    next(error);
  }
};

// Upload and parse teacher file (Excel/CSV) or store PDF
export const uploadTeachers = async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ message: 'No file uploaded' });

    const ext = path.extname(file.filename).toLowerCase();
    if (ext === '.pdf') {
      return res.json({ message: 'PDF uploaded', path: `/uploads/${file.filename}` });
    }

    // Try parsing Excel/CSV
    const workbook = xlsx.readFile(file.path);
    const sheetName = workbook.SheetNames[0];
    const rows = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    const results = { createdUsers: 0, createdProfiles: 0, skipped: 0, errors: [] };

    // SQLite is local and always connected
    const isDbConnected = true;

    for (const row of rows) {
      try {
        const username = row.username || row.Username || '';
        const name = row.name || row.Name || '';
        const email = row.email || row.Email || '';
        const phone = row.phone || row.Phone || '';
        const employeeId = row.employeeId || row.EmployeeId || row.employee || '';
        const department = row.department || row.Department || 'Computer Science';
        const designation = row.designation || row.Designation || '';
        const subjectsRaw = row.subjects || row.Subjects || '';
        const experience = row.experience || row.Experience || 0;

        if (isDbConnected) {
          let user = null;
          if (username) user = await User.findOne({ where: { username } });
          if (!user && email) user = await User.findOne({ where: { email } });

          if (!user) {
            const genUsername = username || (name ? name.toLowerCase().replace(/\s+/g, '_') : `teacher_${Date.now()}`);
            user = await User.create({ username: genUsername, password: 'changeMe123', role: 'teacher', name, email, phone });
            results.createdUsers++;
          }

          const existing = await Teacher.findOne({ where: { userId: user._id } });
          if (!existing) {
            const subjects = (typeof subjectsRaw === 'string') ? subjectsRaw.split(',').map(s => s.trim()).filter(Boolean) : (subjectsRaw || []);
            await Teacher.create({ userId: user._id, employeeId, department, designation, subjects, experience: Number(experience) });
            results.createdProfiles++;
          } else {
            results.skipped++;
          }
        } else {
          let user = null;
          if (username) user = mockUsers.find(u => u.username === username);
          if (!user && email) user = mockUsers.find(u => u.email === email);
          if (!user) {
            const genUsername = username || (name ? name.toLowerCase().replace(/\s+/g, '_') : `teacher_${Date.now()}`);
            const newUser = {
              _id: String(Date.now()) + Math.floor(Math.random() * 1000),
              username: genUsername,
              password: 'hashed_placeholder',
              role: 'teacher',
              name,
              email,
              phone,
            };
            mockUsers.push(newUser);
            user = newUser;
            results.createdUsers++;
          }

          const existing = mockTeachers.find(t => t.userId === user._id);
          if (!existing) {
            const subjects = (typeof subjectsRaw === 'string') ? subjectsRaw.split(',').map(s => s.trim()).filter(Boolean) : (subjectsRaw || []);
            const newTeacher = {
              _id: `t_${Date.now()}_${Math.floor(Math.random()*1000)}`,
              userId: user._id,
              employeeId,
              department,
              designation,
              subjects,
              experience: Number(experience) || 0,
            };
            mockTeachers.push(newTeacher);
            results.createdProfiles++;
          } else results.skipped++;
        }
      } catch (err) {
        results.errors.push(err.message || String(err));
      }
    }

    try { fs.unlinkSync(file.path); } catch (e) { /* ignore */ }

    res.json({ message: 'Teachers upload processed', results });
  } catch (error) {
    next(error);
  }
};
