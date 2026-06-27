# College Management System - Backend

A Node.js/Express backend API for a college management system built with MongoDB.

## Features

- User authentication (JWT)
- Student management
- Teacher management
- Course management
- Role-based access control

## Tech Stack

- Node.js
- Express.js
- MongoDB
- JWT (JSON Web Tokens)
- Bcryptjs (Password hashing)

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and JWT secret:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/college_management
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## Seeding Database

To populate the database with initial mock data:
```bash
node seed.js
```

This will create:
- 2 student users with profiles
- 2 teacher users with profiles

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (protected)

### Students
- `GET /api/students/profile` - Get student's own profile (student only)
- `PUT /api/students/profile` - Update student's profile
- `GET /api/students/stats` - Get student's statistics
- `GET /api/students/all` - Get all students (teacher/admin only)
- `GET /api/students/:id` - Get specific student (teacher/admin only)
- `POST /api/students/create` - Create new student profile (admin only)

### Teachers
- `GET /api/teachers/profile` - Get teacher's own profile (teacher only)
- `PUT /api/teachers/profile` - Update teacher's profile
- `GET /api/teachers/stats` - Get teacher's statistics
- `GET /api/teachers/all` - Get all teachers (teacher/admin only)
- `GET /api/teachers/:id` - Get specific teacher (teacher/admin only)
- `POST /api/teachers/create` - Create new teacher profile (admin only)

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_token>
```

## Test Credentials

After seeding, use these credentials to login:

**Student:**
- Username: `john_student`
- Password: `pass123`
- Role: `student`

**Teacher:**
- Username: `prof_sharma`
- Password: `teach123`
- Role: `teacher`

## CORS Configuration

The API is configured to accept requests from `http://localhost:5173` (React frontend).
Update the CORS origin in `server.js` if your frontend runs on a different port.

## Error Handling

The API includes comprehensive error handling with appropriate HTTP status codes:
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error
