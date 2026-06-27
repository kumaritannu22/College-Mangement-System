import Teacher from '../models/Teacher.js';
import User from '../models/User.js';

export const getTeacherProfile = async (req, res, next) => {
  try {
    const teacherInst = await Teacher.findOne({ where: { userId: req.user.id } });
    if (!teacherInst) return res.status(404).json({ message: 'Teacher profile not found' });

    const teacher = teacherInst.get({ plain: true });
    const userInst = await User.findByPk(req.user.id, {
      attributes: ['username', 'name', 'email', 'phone']
    });
    const user = userInst ? userInst.get({ plain: true }) : {};

    res.json({ ...user, ...teacher });
  } catch (error) {
    next(error);
  }
};

export const updateTeacherProfile = async (req, res, next) => {
  try {
    const { department, designation, subjects, experience, classesToday } = req.body;
    const teacher = await Teacher.findOne({ where: { userId: req.user.id } });
    if (!teacher) return res.status(404).json({ message: 'Teacher profile not found' });

    if (department !== undefined) teacher.department = department;
    if (designation !== undefined) teacher.designation = designation;
    if (subjects !== undefined) teacher.subjects = subjects;
    if (experience !== undefined) teacher.experience = experience;
    if (classesToday !== undefined) teacher.classesToday = classesToday;

    await teacher.save();
    res.json({ message: 'Profile updated successfully', teacher: teacher.get({ plain: true }) });
  } catch (error) {
    next(error);
  }
};

export const getAllTeachers = async (req, res, next) => {
  try {
    const teachersInst = await Teacher.findAll();
    const teachers = teachersInst.map(t => t.get({ plain: true }));
    res.json(teachers);
  } catch (error) {
    next(error);
  }
};

export const getTeacherById = async (req, res, next) => {
  try {
    const teacherInst = await Teacher.findByPk(req.params.id);
    if (!teacherInst) return res.status(404).json({ message: 'Teacher not found' });
    res.json(teacherInst.get({ plain: true }));
  } catch (error) {
    next(error);
  }
};

export const createTeacher = async (req, res, next) => {
  try {
    const { userId, employeeId, department, designation, subjects, experience } = req.body;
    const existing = await Teacher.findOne({ where: { userId } });
    if (existing) return res.status(400).json({ message: 'Teacher profile already exists for this user' });

    const teacher = await Teacher.create({ userId, employeeId, department, designation, subjects: subjects || [], experience: Number(experience) || 0 });
    res.status(201).json({ message: 'Teacher profile created successfully', teacher: teacher.get({ plain: true }) });
  } catch (error) {
    next(error);
  }
};

export const getTeacherStats = async (req, res, next) => {
  try {
    const teacherInst = await Teacher.findOne({ where: { userId: req.user.id } });
    if (!teacherInst) return res.status(404).json({ message: 'Teacher not found' });

    const teacher = teacherInst.get({ plain: true });
    res.json({
      employeeId: teacher.employeeId,
      department: teacher.department,
      designation: teacher.designation,
      subjects: teacher.subjects,
      experience: teacher.experience,
      classesToday: teacher.classesToday,
      taughtCourses: teacher.taughtCourses?.length || 0,
    });
  } catch (error) {
    next(error);
  }
};
