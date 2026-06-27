import express from 'express';
import {
  getTeacherProfile,
  updateTeacherProfile,
  getAllTeachers,
  getTeacherById,
  createTeacher,
  getTeacherStats,
} from '../controllers/teacherController.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Protect all routes with authentication
router.use(authenticateToken);

// Teacher routes
router.get('/profile', authorizeRole('teacher'), getTeacherProfile);
router.put('/profile', authorizeRole('teacher'), updateTeacherProfile);
router.get('/stats', authorizeRole('teacher'), getTeacherStats);

// Admin/Teacher routes to view other teachers
router.get('/all', authorizeRole('teacher', 'admin'), getAllTeachers);
router.get('/:id', authorizeRole('teacher', 'admin'), getTeacherById);
router.post('/create', authorizeRole('admin'), createTeacher);

export default router;
