import Student from '../models/Student.js';
import User from '../models/User.js';

export const getStudentProfile = async (req, res, next) => {
  try {
    const studentInst = await Student.findOne({ where: { userId: req.user.id } });
    if (!studentInst) return res.status(404).json({ message: 'Student profile not found' });

    const student = studentInst.get({ plain: true });
    const userInst = await User.findByPk(req.user.id, {
      attributes: ['username', 'name', 'email', 'phone']
    });
    const user = userInst ? userInst.get({ plain: true }) : {};
    
    res.json({ ...user, ...student });
  } catch (error) {
    next(error);
  }
};

export const updateStudentProfile = async (req, res, next) => {
  try {
    const { cgpa, attendance, subjects } = req.body;
    const student = await Student.findOne({ where: { userId: req.user.id } });
    if (!student) return res.status(404).json({ message: 'Student profile not found' });

    if (cgpa !== undefined) student.cgpa = cgpa;
    if (attendance !== undefined) student.attendance = attendance;
    if (subjects !== undefined) student.subjects = subjects;

    await student.save();
    res.json({ message: 'Profile updated successfully', student: student.get({ plain: true }) });
  } catch (error) {
    next(error);
  }
};

export const getAllStudents = async (req, res, next) => {
  try {
    const studentsInst = await Student.findAll();
    const students = studentsInst.map(s => s.get({ plain: true }));
    res.json(students);
  } catch (error) {
    next(error);
  }
};

export const getStudentById = async (req, res, next) => {
  try {
    const studentInst = await Student.findByPk(req.params.id);
    if (!studentInst) return res.status(404).json({ message: 'Student not found' });
    res.json(studentInst.get({ plain: true }));
  } catch (error) {
    next(error);
  }
};

export const createStudent = async (req, res, next) => {
  try {
    const { userId, rollNo, branch, semester, subjects } = req.body;
    const existing = await Student.findOne({ where: { userId } });
    if (existing) return res.status(400).json({ message: 'Student profile already exists for this user' });

    const student = await Student.create({ userId, rollNo, branch, semester: Number(semester), subjects: subjects || [] });
    res.status(201).json({ message: 'Student profile created successfully', student: student.get({ plain: true }) });
  } catch (error) {
    next(error);
  }
};

export const getStudentStats = async (req, res, next) => {
  try {
    const studentInst = await Student.findOne({ where: { userId: req.user.id } });
    if (!studentInst) return res.status(404).json({ message: 'Student not found' });

    const student = studentInst.get({ plain: true });
    res.json({
      rollNo: student.rollNo,
      branch: student.branch,
      semester: student.semester,
      cgpa: student.cgpa,
      attendance: student.attendance,
      subjects: student.subjects,
      enrolledCourses: student.enrolledCourses?.length || 0,
    });
  } catch (error) {
    next(error);
  }
};
