import dotenv from 'dotenv';
import { sequelize, connectDB } from './config/db.js';
import User from './models/User.js';
import Student from './models/Student.js';
import Teacher from './models/Teacher.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Recreate all tables (clear existing database)
    await sequelize.sync({ force: true });
    console.log('✅ SQLite database cleared and schemas recreated');

    // Create student users
    const student1 = await User.create({
      username: 'john_student',
      password: 'pass123',
      role: 'student',
      name: 'John Doe',
      email: 'john@college.edu',
      phone: '9876543210',
    });

    const student2 = await User.create({
      username: 'jane_student',
      password: 'pass456',
      role: 'student',
      name: 'Jane Smith',
      email: 'jane@college.edu',
      phone: '9876543211',
    });

    // Create teacher users
    const teacher1 = await User.create({
      username: 'prof_sharma',
      password: 'teach123',
      role: 'teacher',
      name: 'Dr. Rajesh Sharma',
      email: 'sharma@college.edu',
      phone: '9876543212',
    });

    const teacher2 = await User.create({
      username: 'prof_gupta',
      password: 'teach456',
      role: 'teacher',
      name: 'Dr. Priya Gupta',
      email: 'gupta@college.edu',
      phone: '9876543213',
    });

    // Create student profiles
    await Student.create({
      userId: student1._id,
      rollNo: 'CS2021001',
      branch: 'Computer Science',
      semester: 6,
      cgpa: 8.7,
      attendance: 85,
      subjects: ['Data Structures', 'DBMS', 'Operating Systems', 'CN', 'Web Dev'],
    });

    await Student.create({
      userId: student2._id,
      rollNo: 'CS2021002',
      branch: 'Computer Science',
      semester: 6,
      cgpa: 9.2,
      attendance: 92,
      subjects: ['Data Structures', 'DBMS', 'Operating Systems', 'CN', 'Web Dev'],
    });

    // Create teacher profiles
    await Teacher.create({
      userId: teacher1._id,
      employeeId: 'TCH1001',
      department: 'Computer Science',
      designation: 'Associate Professor',
      subjects: ['Data Structures', 'Algorithms'],
      experience: 12,
      classesToday: 3,
    });

    await Teacher.create({
      userId: teacher2._id,
      employeeId: 'TCH1002',
      department: 'Computer Science',
      designation: 'Assistant Professor',
      subjects: ['DBMS', 'Web Development'],
      experience: 5,
      classesToday: 2,
    });

    console.log('✅ SQLite database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding SQL database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
