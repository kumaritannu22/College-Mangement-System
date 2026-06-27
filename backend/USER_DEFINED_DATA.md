# User-Defined Data Management

The College Management System now supports user-defined data input. You can add students, teachers, and manage all data through the API and UI.

## API Endpoints

### 1. Register New User
**Endpoint:** `POST /api/admin/register`  
**Authentication:** Not required (Public)

Register a new student, teacher, or admin user.

**Request:**
```json
{
  "username": "rahul_student",
  "password": "pass123",
  "role": "student",
  "name": "Rahul Singh",
  "email": "rahul@college.edu",
  "phone": "9123456789"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "11",
    "username": "rahul_student",
    "role": "student",
    "name": "Rahul Singh",
    "email": "rahul@college.edu"
  }
}
```

---

### 2. Add Student Profile
**Endpoint:** `POST /api/admin/student/add`  
**Authentication:** Required (Admin only)  
**Header:** `Authorization: Bearer <token>`

Add a student profile to an existing user account.

**Request:**
```json
{
  "userId": "11",
  "rollNo": "CS2021010",
  "branch": "Computer Science",
  "semester": 4,
  "subjects": ["Data Structures", "DBMS", "Algorithms"]
}
```

**Response:**
```json
{
  "message": "Student profile created successfully",
  "student": {
    "_id": "s7",
    "userId": "11",
    "rollNo": "CS2021010",
    "branch": "Computer Science",
    "semester": 4,
    "cgpa": 0,
    "attendance": 0,
    "subjects": ["Data Structures", "DBMS", "Algorithms"]
  }
}
```

---

### 3. Add Teacher Profile
**Endpoint:** `POST /api/admin/teacher/add`  
**Authentication:** Required (Admin only)  
**Header:** `Authorization: Bearer <token>`

Add a teacher profile to an existing user account.

**Request:**
```json
{
  "userId": "8",
  "employeeId": "TCH1005",
  "department": "Computer Science",
  "designation": "Assistant Professor",
  "subjects": ["Web Development", "JavaScript"],
  "experience": 4
}
```

**Response:**
```json
{
  "message": "Teacher profile created successfully",
  "teacher": {
    "_id": "t5",
    "userId": "8",
    "employeeId": "TCH1005",
    "department": "Computer Science",
    "designation": "Assistant Professor",
    "subjects": ["Web Development", "JavaScript"],
    "experience": 4,
    "classesToday": 0
  }
}
```

---

### 4. Get All Data
**Endpoint:** `GET /api/admin/data`  
**Authentication:** Required  
**Header:** `Authorization: Bearer <token>`

Retrieve all users, students, and teachers data.

**Response:**
```json
{
  "users": [
    {
      "_id": "1",
      "username": "john_student",
      "role": "student",
      "name": "John Doe",
      "email": "john.doe@student.college.edu",
      "phone": "9876543210"
    }
  ],
  "students": [
    {
      "_id": "s1",
      "userId": "1",
      "rollNo": "CS2021001",
      "branch": "Computer Science",
      "semester": 6,
      "cgpa": 8.7,
      "attendance": 85,
      "subjects": ["Data Structures", "DBMS", "Operating Systems"]
    }
  ],
  "teachers": [
    {
      "_id": "t1",
      "userId": "3",
      "employeeId": "TCH1001",
      "department": "Computer Science",
      "designation": "Associate Professor",
      "subjects": ["Data Structures", "Algorithms"],
      "experience": 12,
      "classesToday": 3
    }
  ]
}
```

---

### 5. Get All Users
**Endpoint:** `GET /api/admin/users`  
**Authentication:** Required (Admin only)  
**Header:** `Authorization: Bearer <token>`

List all registered users.

---

### 6. Update User
**Endpoint:** `PUT /api/admin/users/:userId`  
**Authentication:** Required (Admin only)  
**Header:** `Authorization: Bearer <token>`

Update user information.

**Request:**
```json
{
  "name": "John Smith",
  "email": "john.smith@college.edu",
  "phone": "9876543220"
}
```

---

### 7. Delete User
**Endpoint:** `DELETE /api/admin/users/:userId`  
**Authentication:** Required (Admin only)  
**Header:** `Authorization: Bearer <token>`

Delete a user and their associated profiles.

---

## Web UI - Data Management

Access the data management interface at: **`http://localhost:5173/admin/data-management`**

### Features:

1. **Users Tab**
   - View all registered users
   - Add new users (students, teachers, admin)
   - Delete users
   - See user roles and contact information

2. **Students Tab**
   - View all student profiles
   - Add new student profiles (requires existing user account)
   - Set branch, semester, roll number, and subjects
   - View CGPA and attendance

3. **Teachers Tab**
   - View all teacher profiles
   - Add new teacher profiles (requires existing user account)
   - Set department, designation, experience, and subjects
   - View employee ID and class schedule

---

## Valid Values

### Branches:
- Computer Science
- Electronics
- Mechanical
- Civil
- Electrical

### Roles:
- student
- teacher
- admin

### Semester:
- 1 to 8

---

## Example Workflow

### Step 1: Register a New Student
```bash
curl -X POST http://localhost:5000/api/admin/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "new_student",
    "password": "password123",
    "role": "student",
    "name": "Alex Kumar",
    "email": "alex@college.edu",
    "phone": "9123456789"
  }'
```

### Step 2: Get the User ID from Response
```
User ID: 11
```

### Step 3: Add Student Profile
```bash
curl -X POST http://localhost:5000/api/admin/student/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <admin_token>" \
  -d '{
    "userId": "11",
    "rollNo": "CS2021010",
    "branch": "Computer Science",
    "semester": 4,
    "subjects": ["Data Structures", "DBMS"]
  }'
```

### Step 4: Login and Use
The student can now login with username: `new_student` and password: `password123`

---

## Test Credentials

**Admin User:**
- Username: admin
- Password: admin123
- Role: admin

**Pre-configured Student:**
- Username: john_student
- Password: pass123
- Role: student

**Pre-configured Teacher:**
- Username: prof_sharma
- Password: teach123
- Role: teacher

---

## Notes

- All data is stored in memory and will be reset when the server restarts
- Passwords are hashed using bcrypt for security
- User IDs are auto-generated starting from ID 11 for new users
- All timestamps are tracked automatically
