import express from 'express';
import {
  getStudentProfile,
  updateStudentProfile,
  getAllStudents,
  getStudentById,
  createStudent,
  getStudentStats,
} from '../controllers/studentController.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Protect all routes with authentication
router.use(authenticateToken);

// Student routes
router.get('/profile', authorizeRole('student'), getStudentProfile);
router.put('/profile', authorizeRole('student'), updateStudentProfile);
router.get('/stats', authorizeRole('student'), getStudentStats);

// Admin/Teacher routes to manage students
router.get('/all', authorizeRole('teacher', 'admin'), getAllStudents);
router.get('/:id', authorizeRole('teacher', 'admin'), getStudentById);
router.post('/create', authorizeRole('admin'), createStudent);

export default router;
