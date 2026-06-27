import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import {
  registerUser,
  addStudentProfile,
  addTeacherProfile,
  getAllUsers,
  getAllData,
  deleteUser,
  updateUser,
  uploadStudents,
  uploadTeachers,
} from '../controllers/adminController.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// ensure uploads folder exists
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, unique + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Public route - Register new user
router.post('/register', registerUser);

// Protected routes - require authentication
router.use(authenticateToken);

// Get all data (accessible to authenticated users)
router.get('/data', getAllData);

// Get all users (admin only)
router.get('/users', authorizeRole('admin'), getAllUsers);

// Add student profile to a user
router.post('/student/add', authorizeRole('admin'), addStudentProfile);

// Add teacher profile to a user
router.post('/teacher/add', authorizeRole('admin'), addTeacherProfile);

// Upload students data (Excel/CSV) or PDFs
router.post('/upload/students', authorizeRole('admin'), upload.single('file'), uploadStudents);

// Upload teachers data (Excel/CSV) or PDFs
router.post('/upload/teachers', authorizeRole('admin'), upload.single('file'), uploadTeachers);

// Update user
router.put('/users/:userId', authorizeRole('admin'), updateUser);

// Delete user
router.delete('/users/:userId', authorizeRole('admin'), deleteUser);

export default router;
