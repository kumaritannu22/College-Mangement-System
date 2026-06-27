// In-memory mock data storage for testing without MongoDB
export const users = [
  // Students
  {
    _id: "1",
    username: "john_student",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of pass123
    role: "student",
    name: "John Doe",
    email: "john.doe@student.college.edu",
    phone: "9876543210",
  },
  {
    _id: "2",
    username: "jane_student",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of pass456
    role: "student",
    name: "Jane Smith",
    email: "jane.smith@student.college.edu",
    phone: "9876543211",
  },
  {
    _id: "4",
    username: "rahul_patel",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of pass123
    role: "student",
    name: "Rahul Patel",
    email: "rahul.patel@student.college.edu",
    phone: "9123456789",
  },
  {
    _id: "5",
    username: "priya_nair",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of pass123
    role: "student",
    name: "Priya Nair",
    email: "priya.nair@student.college.edu",
    phone: "9234567890",
  },
  {
    _id: "6",
    username: "akshay_kumar",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of pass123
    role: "student",
    name: "Akshay Kumar",
    email: "akshay.kumar@student.college.edu",
    phone: "9345678901",
  },
  {
    _id: "7",
    username: "sneha_reddy",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of pass123
    role: "student",
    name: "Sneha Reddy",
    email: "sneha.reddy@student.college.edu",
    phone: "9456789012",
  },
  // Teachers
  {
    _id: "3",
    username: "prof_sharma",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of teach123
    role: "teacher",
    name: "Dr. Rajesh Sharma",
    email: "rajesh.sharma@college.edu",
    phone: "9876543212",
  },
  {
    _id: "8",
    username: "prof_gupta",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of teach456
    role: "teacher",
    name: "Dr. Priya Gupta",
    email: "priya.gupta@college.edu",
    phone: "9123456788",
  },
  {
    _id: "9",
    username: "prof_verma",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of teach789
    role: "teacher",
    name: "Prof. Arvind Verma",
    email: "arvind.verma@college.edu",
    phone: "9234567891",
  },
  {
    _id: "10",
    username: "prof_kapoor",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of teach101
    role: "teacher",
    name: "Prof. Ritu Kapoor",
    email: "ritu.kapoor@college.edu",
    phone: "9345678902",
  },
  // Admin
  {
    _id: "11",
    username: "admin",
    password: "$2a$10$8KVc8TyA4n8f8n8f8n8f8uH9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z", // hash of admin123
    role: "admin",
    name: "System Administrator",
    email: "admin@college.edu",
    phone: "9999999999",
  },
];

export const students = [
  {
    _id: "s1",
    userId: "1",
    rollNo: "CS2021001",
    branch: "Computer Science",
    semester: 6,
    cgpa: 8.7,
    attendance: 85,
    subjects: ["Data Structures", "DBMS", "Operating Systems", "Computer Networks", "Web Development"],
  },
  {
    _id: "s2",
    userId: "2",
    rollNo: "CS2021002",
    branch: "Computer Science",
    semester: 6,
    cgpa: 9.2,
    attendance: 92,
    subjects: ["Data Structures", "DBMS", "Operating Systems", "Computer Networks", "Web Development"],
  },
  {
    _id: "s3",
    userId: "4",
    rollNo: "EC2021015",
    branch: "Electronics",
    semester: 4,
    cgpa: 8.1,
    attendance: 88,
    subjects: ["Digital Electronics", "Signals & Systems", "Microprocessors", "Electromagnetic Theory"],
  },
  {
    _id: "s4",
    userId: "5",
    rollNo: "CS2021008",
    branch: "Computer Science",
    semester: 3,
    cgpa: 9.1,
    attendance: 95,
    subjects: ["Programming in C", "Mathematics III", "Physics III", "Digital Logic"],
  },
  {
    _id: "s5",
    userId: "6",
    rollNo: "ME2021012",
    branch: "Mechanical",
    semester: 5,
    cgpa: 7.8,
    attendance: 82,
    subjects: ["Thermodynamics", "Heat Transfer", "Manufacturing Processes", "Fluid Mechanics"],
  },
  {
    _id: "s6",
    userId: "7",
    rollNo: "CE2021009",
    branch: "Civil",
    semester: 4,
    cgpa: 8.4,
    attendance: 89,
    subjects: ["Structural Analysis", "Building Materials", "Surveying", "Hydraulics"],
  },
];

export const teachers = [
  {
    _id: "t1",
    userId: "3",
    employeeId: "TCH1001",
    department: "Computer Science",
    designation: "Associate Professor",
    subjects: ["Data Structures", "Algorithms", "Programming Languages"],
    experience: 12,
    classesToday: 3,
  },
  {
    _id: "t2",
    userId: "8",
    employeeId: "TCH1002",
    department: "Computer Science",
    designation: "Assistant Professor",
    subjects: ["DBMS", "Web Development", "Software Engineering"],
    experience: 5,
    classesToday: 2,
  },
  {
    _id: "t3",
    userId: "9",
    employeeId: "TCH1003",
    department: "Electronics",
    designation: "Professor",
    subjects: ["Digital Electronics", "Microprocessors", "Embedded Systems"],
    experience: 18,
    classesToday: 2,
  },
  {
    _id: "t4",
    userId: "10",
    employeeId: "TCH1004",
    department: "Mechanical",
    designation: "Assistant Professor",
    subjects: ["Thermodynamics", "Heat Transfer", "Fluid Mechanics"],
    experience: 4,
    classesToday: 3,
  },
];
