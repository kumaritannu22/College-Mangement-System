# College Management System - Complete Backend Documentation

Welcome! This is a professional backend API for the College Management System. This document covers everything you need to know.

## 📋 Quick Links

- [Setup Guide](SETUP_GUIDE.md) - Full project setup
- [Backend README](backend/README.md) - API documentation
- [Quick Start](backend/QUICKSTART.md) - Fast setup
- [Integration Guide](INTEGRATION_GUIDE.md) - Frontend connection

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js 14+
- MongoDB (local or Atlas)
- npm

### Installation

1. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
node seed.js
npm run dev
```

2. **Frontend Setup** (in another terminal)
```bash
cd collegeManagementSystem
npm install
npm run dev
```

3. **Open in Browser**
```
http://localhost:5173
```

4. **Test Login**
- Username: `john_student` / Password: `pass123`
- Username: `prof_sharma` / Password: `teach123`

## 📁 Backend Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── models/                   # Database schemas
│   ├── User.js              # User model
│   ├── Student.js           # Student profile
│   ├── Teacher.js           # Teacher profile
│   └── Course.js            # Course model
├── controllers/             # Business logic
│   ├── authController.js    # Auth handlers
│   ├── studentController.js # Student handlers
│   └── teacherController.js # Teacher handlers
├── routes/                  # API routes
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   └── teacherRoutes.js
├── middleware/              # Auth & errors
│   ├── auth.js             # JWT middleware
│   └── errorHandler.js     # Error handling
├── server.js               # Main app
├── seed.js                 # Database seeder
├── package.json
└── .env                    # Configuration
```

## 🔑 Key Features

### Authentication
- ✅ User registration and login
- ✅ JWT token-based auth
- ✅ Password hashing with bcryptjs
- ✅ Role-based access control

### User Management
- ✅ Student profiles with grades
- ✅ Teacher profiles with subjects
- ✅ User role management

### Data Models
- ✅ User (credentials, contact)
- ✅ Student (academic info)
- ✅ Teacher (employment info)
- ✅ Course (course details)

## 🔌 API Endpoints

### Authentication (`/api/auth`)
```
POST   /register     - Register new user
POST   /login        - Login and get token
GET    /profile      - Get current user profile
```

### Students (`/api/students`)
```
GET    /profile      - Get own profile
GET    /stats        - Get own statistics
PUT    /profile      - Update own profile
GET    /all          - Get all students (teacher/admin)
GET    /:id          - Get specific student (teacher/admin)
POST   /create       - Create student profile (admin)
```

### Teachers (`/api/teachers`)
```
GET    /profile      - Get own profile
GET    /stats        - Get own statistics
PUT    /profile      - Update own profile
GET    /all          - Get all teachers (teacher/admin)
GET    /:id          - Get specific teacher (teacher/admin)
POST   /create       - Create teacher profile (admin)
```

## 🔐 Authentication Details

### How It Works
1. User logs in with username, password, and role
2. Server validates credentials
3. JWT token generated and sent to client
4. Client stores token in localStorage
5. Client includes token in all protected requests

### Token Format
```
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Token Expiry
- Default: 7 days
- Stored in: localStorage
- Validated on: every protected request

## 🔴 Error Handling

### HTTP Status Codes
```
200 - OK (success)
201 - Created (resource created)
400 - Bad Request (validation error)
401 - Unauthorized (no/invalid token)
403 - Forbidden (insufficient permissions)
404 - Not Found (resource doesn't exist)
500 - Server Error (unexpected error)
```

### Error Response Format
```json
{
  "message": "Descriptive error message"
}
```

## 📊 Database Models

### User Schema
```javascript
{
  username: String,      // unique
  password: String,      // hashed
  role: String,          // "student", "teacher", "admin"
  name: String,
  email: String,         // unique
  phone: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Student Schema
```javascript
{
  userId: ObjectId,      // ref to User
  rollNo: String,        // unique
  branch: String,
  semester: Number,      // 1-8
  cgpa: Number,          // 0-10
  attendance: Number,    // 0-100
  subjects: [String],
  enrolledCourses: [ObjectId],  // ref to Course
}
```

### Teacher Schema
```javascript
{
  userId: ObjectId,      // ref to User
  employeeId: String,    // unique
  department: String,
  designation: String,
  subjects: [String],
  experience: Number,    // years
  classesToday: Number,
  taughtCourses: [ObjectId],    // ref to Course
}
```

### Course Schema
```javascript
{
  courseCode: String,    // unique
  courseName: String,
  description: String,
  instructor: ObjectId,  // ref to Teacher
  semester: Number,
  credits: Number,
  capacity: Number,
  enrolledStudents: [ObjectId],  // ref to Student
}
```

## ⚙️ Configuration

### Environment Variables (`.env`)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/college_management
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### MongoDB Setup

**Option 1: Local MongoDB**
```bash
# Windows
mongod

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Option 2: MongoDB Atlas (Cloud)**
1. Create account: https://mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Add to `.env`: `MONGODB_URI=mongodb+srv://...`

## 🧪 Testing

### Using Postman
1. Import API endpoints
2. Set base URL: `http://localhost:5000/api`
3. Test endpoints
4. Copy token from login response
5. Add to Auth header for protected routes

### Using curl
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john_student","password":"pass123","role":"student"}'

# Get profile
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🐛 Troubleshooting

### Backend Won't Start
- Check Node.js is installed: `node -v`
- Install dependencies: `npm install`
- Check port 5000 is available

### Database Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- For Atlas, check IP whitelist

### Login Fails with Valid Credentials
- Run `node seed.js` to populate database
- Check backend logs for errors
- Ensure user role matches

### CORS Error in Frontend
- Backend CORS is set to `http://localhost:5173`
- If frontend is on different port, update backend

## 📈 Production Deployment

### Backend Deployment Options
- Heroku
- Railway.app
- AWS Elastic Beanstalk
- Google Cloud Run
- DigitalOcean

### Pre-Deployment Checklist
- [ ] Update `.env` with production values
- [ ] Change JWT_SECRET to strong value
- [ ] Set NODE_ENV=production
- [ ] Use production MongoDB
- [ ] Update CORS origins
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Setup logging
- [ ] Configure backups

### Example: Deploy to Railway
```bash
1. Create account: railway.app
2. Connect GitHub repo
3. Add environment variables
4. Deploy
5. Get public URL
6. Update frontend API URL
```

## 🎓 Learning Resources

### Technologies Used
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM/ORM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Useful Links
- Express: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- Mongoose: https://mongoosejs.com
- JWT: https://jwt.io
- MDN: https://developer.mozilla.org

## 📞 Support

### For Issues
1. Check logs: Look at console output
2. Check `.env` configuration
3. Verify database connection
4. Read error messages carefully
5. Check provided guides

### Common Issues
**See troubleshooting section above or SETUP_GUIDE.md**

## 📝 Next Steps

1. ✅ Backend setup complete
2. ✅ Frontend connected to backend
3. 🔄 Test login with demo credentials
4. 📊 Explore API endpoints
5. 🎨 Customize user interface
6. 📦 Add new features
7. ☁️ Deploy to production

## 🚀 Future Enhancements

- [ ] Payment integration
- [ ] Email notifications
- [ ] File uploads
- [ ] Real-time chat
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Calendar sync
- [ ] Report generation

---

**Happy coding! 🎉**

For complete setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)
