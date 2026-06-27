# College Management System - Full Setup Guide

This is a complete full-stack college management system with React frontend and Node.js/Express backend.

## Project Structure

```
collegeManagementSystem/
├── frontend/  (React + Vite)
│   ├── src/
│   ├── package.json
│   └── ...
└── backend/   (Node.js + Express + MongoDB)
    ├── models/
    ├── controllers/
    ├── routes/
    ├── middleware/
    ├── package.json
    └── server.js
```

## Prerequisites

- Node.js (v14+)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

Edit `.env` with your MongoDB URI:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/college_management
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

**Note:** If using MongoDB Atlas, replace the URI with your connection string.

Seed the database with sample data:
```bash
node seed.js
```

Start the development server:
```bash
npm run dev
```

The backend will be running on `http://localhost:5000`

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd collegeManagementSystem
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

The frontend will be running on `http://localhost:5173`

## Running Both Servers

You need to run **two terminals**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd collegeManagementSystem
npm run dev
```

Then open your browser to `http://localhost:5173`

## Test Credentials

After seeding the database, use these credentials to test:

**Student Login:**
- Username: `john_student`
- Password: `pass123`
- Role: Student

**Teacher Login:**
- Username: `prof_sharma`
- Password: `teach123`
- Role: Teacher

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Role-based access control (Student/Teacher)
- Token stored in localStorage

### Student Dashboard
- View personal profile (Roll No, Branch, Semester, CGPA)
- View attendance and grades
- View enrolled subjects
- Update profile information

### Teacher Dashboard
- View personal profile (Employee ID, Department, Designation)
- View assigned subjects
- View schedule
- View student statistics

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/profile` - Get current user profile

### Student Endpoints
- `GET /api/students/profile` - Get student profile
- `GET /api/students/stats` - Get student statistics
- `PUT /api/students/profile` - Update student profile
- `GET /api/students/all` - Get all students (teacher/admin)

### Teacher Endpoints
- `GET /api/teachers/profile` - Get teacher profile
- `GET /api/teachers/stats` - Get teacher statistics
- `PUT /api/teachers/profile` - Update teacher profile
- `GET /api/teachers/all` - Get all teachers (teacher/admin)

## Database Models

### User
- Username, Email, Password (hashed)
- Name, Phone, Role
- Timestamps

### Student
- User reference
- Roll No, Branch, Semester
- CGPA, Attendance
- Subjects array

### Teacher
- User reference
- Employee ID, Department
- Designation, Subjects, Experience
- Classes assigned

### Course
- Course code and name
- Instructor reference
- Semester, Credits, Capacity
- Enrolled students list

## MongoDB Setup

### Local MongoDB
If using local MongoDB:
```bash
# Windows
mongod

# Mac/Linux
brew services start mongodb-community
```

### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

## Troubleshooting

### Backend won't connect to MongoDB
- Ensure MongoDB is running
- Check MongoDB URI in `.env`
- Verify MongoDB credentials if using Atlas

### Frontend can't reach backend
- Ensure backend is running on port 5000
- Check CORS settings in `server.js`
- Verify frontend is connecting to `http://localhost:5000/api`

### Login fails with valid credentials
- Run `node seed.js` to populate database
- Clear browser localStorage and try again
- Check backend logs for errors

### Port already in use
- Backend (5000): `lsof -i :5000` (Mac) or `netstat -tuln | grep 5000` (Linux)
- Frontend (5173): `lsof -i :5173` (Mac) or `netstat -tuln | grep 5173` (Linux)

## Next Steps

### Enhancements
- Add more courses and batch management
- Implement assignment submission system
- Add real-time notifications
- Add payment management
- Implement advanced reporting
- Add file upload capabilities
- Email notifications

### Production Deployment
- Deploy backend to Heroku, Railway, or AWS
- Deploy frontend to Vercel, Netlify, or GitHub Pages
- Use production MongoDB cluster
- Configure environment variables properly
- Enable HTTPS

## File Structure

```
backend/
├── config/
│   └── db.js           # MongoDB connection
├── models/
│   ├── User.js         # User schema
│   ├── Student.js      # Student schema
│   ├── Teacher.js      # Teacher schema
│   └── Course.js       # Course schema
├── controllers/
│   ├── authController.js
│   ├── studentController.js
│   └── teacherController.js
├── routes/
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   └── teacherRoutes.js
├── middleware/
│   ├── auth.js        # JWT authentication
│   └── errorHandler.js
├── server.js          # Main server file
├── seed.js            # Database seeding
├── package.json
└── .env              # Environment variables

collegeManagementSystem/ (Frontend)
├── src/
│   ├── components/
│   │   ├── Login/
│   │   ├── Dashboard/
│   │   └── common/
│   ├── context/
│   │   └── AuthContext.jsx   # Auth state management
│   ├── services/
│   │   └── api.js            # API calls
│   ├── hooks/
│   │   └── useApi.js         # Custom hooks
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Support & Documentation

For more information:
- Express docs: https://expressjs.com
- MongoDB docs: https://docs.mongodb.com
- React docs: https://react.dev
- JWT docs: https://jwt.io
