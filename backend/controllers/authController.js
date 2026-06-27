import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import { Op } from 'sequelize';
import User from '../models/User.js';
import Student from '../models/Student.js';
import Teacher from '../models/Teacher.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here_change_in_production';

// Helper to check if database is connected (SQLite/SQL is always assumed active)
const usingDB = () => true;

export const register = async (req, res, next) => {
  try {
    const { username, password, role, name, email, phone } = req.body;

    if (usingDB()) {
      const exists = await User.findOne({
        where: {
          [Op.or]: [{ username }, { email }]
        }
      });
      if (exists) return res.status(400).json({ message: 'User already exists' });

      const user = await User.create({ username, password, role, name, email, phone: phone || '' });
      const token = jwt.sign({ id: user._id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn: '7d' });

      return res.status(201).json({
        message: 'User registered successfully',
        token,
        user: {
          id: user._id,
          username: user.username,
          role: user.role,
          name: user.name,
          email: user.email,
          phone: user.phone
        }
      });
    }

    return res.status(500).json({ message: 'Registration unavailable. Start server with a database connection.' });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password || !role) return res.status(400).json({ message: 'Username, password, and role are required' });

    if (usingDB()) {
      const user = await User.findOne({ where: { username } });
      if (!user) return res.status(401).json({ message: 'Invalid credentials' });
      if (user.role !== role) return res.status(401).json({ message: 'Invalid role for this user' });

      const isMatch = await user.comparePassword(password);
      if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

      // Fetch profile
      let profileData = {
        id: user._id,
        username: user.username,
        role: user.role,
        name: user.name,
        email: user.email,
        phone: user.phone,
      };

      if (role === 'student') {
        const studentInst = await Student.findOne({ where: { userId: user._id } });
        const student = studentInst ? studentInst.get({ plain: true }) : null;
        profileData = { ...profileData, rollNo: student?.rollNo || 'N/A', branch: student?.branch || 'N/A', semester: student?.semester || 0, cgpa: student?.cgpa || 0, attendance: student?.attendance || 0, subjects: student?.subjects || [] };
      } else if (role === 'teacher') {
        const teacherInst = await Teacher.findOne({ where: { userId: user._id } });
        const teacher = teacherInst ? teacherInst.get({ plain: true }) : null;
        profileData = { ...profileData, employeeId: teacher?.employeeId || 'N/A', department: teacher?.department || 'N/A', designation: teacher?.designation || 'N/A', experience: teacher?.experience || 0, classesToday: teacher?.classesToday || 0, subjects: teacher?.subjects || [] };
      }

      const token = jwt.sign({ id: user._id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({ message: 'Login successful', token, user: profileData });
    }

    return res.status(500).json({ message: 'Login unavailable. Start server with a database connection.' });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    if (usingDB()) {
      const user = await User.findByPk(req.user.id, {
        attributes: { exclude: ['password'] },
        raw: true
      });
      if (!user) return res.status(404).json({ message: 'User not found' });
      return res.json(user);
    }

    return res.status(500).json({ message: 'Profile unavailable. Start server with a database connection.' });
  } catch (error) {
    next(error);
  }
};
