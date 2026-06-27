# Frontend Backend Integration Guide

This guide explains how the frontend and backend communicate, and how to configure the connection.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend (5173)                     │
│  ├─ Components (Login, Dashboards)                           │
│  ├─ AuthContext (State Management)                           │
│  └─ API Service (HTTP Requests)                              │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/REST
                         │ JWT Token
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Express Backend (5000)                      │
│  ├─ Routes (Auth, Students, Teachers)                        │
│  ├─ Controllers (Business Logic)                             │
│  ├─ Models (Schemas)                                         │
│  └─ Middleware (Auth, Error Handling)                        │
└────────────────────────┬────────────────────────────────────┘
                         │ Mongoose ODM
                         ▼
                  ┌──────────────┐
                  │   MongoDB    │
                  └──────────────┘
```

## API Communication Flow

### 1. User Login Flow

```
1. User enters credentials in LoginPage.jsx
2. Form submission calls AuthContext.login()
3. login() makes POST to /api/auth/login
4. Backend validates credentials and returns JWT token
5. Token stored in localStorage
6. Frontend redirects to appropriate dashboard
```

### 2. Authenticated API Calls

```
1. Component needs data (e.g., student stats)
2. Retrieves token from localStorage
3. Makes request with Bearer token
4. Backend middleware (authenticateToken) validates JWT
5. If valid, request processed and data returned
6. Frontend updates component state with data
```

## API Services

### Location: `src/services/api.js`

Contains organized API calls:
- `authAPI.login()` - User authentication
- `authAPI.register()` - User registration
- `studentAPI.getProfile()` - Get student profile
- `studentAPI.getStats()` - Get student stats
- `teacherAPI.getProfile()` - Get teacher profile
- `teacherAPI.getStats()` - Get teacher stats

### Example Usage in Components

```javascript
import { studentAPI } from '../services/api';
import { useStudentData } from '../hooks/useApi';

// Using the hook
const { studentData, loading, error } = useStudentData();

// Or direct API call
const fetchData = async () => {
  try {
    const stats = await studentAPI.getStats();
    console.log(stats);
  } catch (error) {
    console.error(error.message);
  }
};
```

## Authentication Flow

### Token Storage
- JWT token stored in `localStorage` under key `'token'`
- User data stored in `localStorage` under key `'user'`
- Both retrieved on app startup in AuthContext

### Protected Routes
Protected routes check if user is logged in:
```javascript
// In component
const { user } = useAuth();

if (!user) {
  // Redirect to login
}
```

## Environment Configuration

### Frontend API URL
Default: `http://localhost:5000/api`

To change the API URL:
1. Edit `src/services/api.js`
2. Change `API_BASE_URL` constant

### Backend API Base URL
Default: `http://localhost:5000`

To change the backend URL:
1. Edit frontend CORS origin in `backend/server.js`
2. Update frontend API URL in `src/services/api.js`

## CORS Configuration

### Current Setup
```javascript
// backend/server.js
app.use(cors({
  origin: 'http://localhost:5173', // React dev server
  credentials: true,
}));
```

### For Production
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
```

Add to `.env`:
```
FRONTEND_URL=https://yourdomain.com
```

## Debugging API Issues

### Check Backend Logs
```bash
npm run dev  # In backend directory
# Look for connection messages and errors
```

### Check Frontend Network Requests
1. Open Chrome DevTools (F12)
2. Go to Network tab
3. Make a request
4. Check request/response headers
5. Look for 401/403 for auth errors

### Common Issues

**401 Unauthorized**
- Token missing or expired
- Solution: Re-login to get new token

**403 Forbidden**
- User role doesn't have permission
- Solution: Ensure user has correct role

**CORS Error**
- Frontend origin not allowed
- Solution: Update backend CORS settings

**Connection Refused**
- Backend not running
- Solution: Start backend with `npm run dev`

## Testing API Manually

Use Postman or curl:

```bash
# 1. Get token by logging in
TOKEN=$(curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john_student","password":"pass123","role":"student"}' \
  | jq -r '.token')

# 2. Use token to access protected endpoint
curl -X GET http://localhost:5000/api/students/stats \
  -H "Authorization: Bearer $TOKEN"
```

## Production Deployment

### Frontend (Vercel/Netlify)
```
1. Update API_BASE_URL to production API
2. Deploy frontend
3. Test API connectivity
```

### Backend (Heroku/Railway)
```
1. Set environment variables
2. Deploy backend
3. Update frontend API URL
4. Update CORS origins
```

### MongoDB Atlas
```
1. Create production cluster
2. Update MONGODB_URI in backend .env
3. Ensure network access is enabled
4. Test database connection
```

## API Response Format

### Success Response (200)
```json
{
  "message": "Operation successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "username": "john_student",
    "role": "student",
    "name": "John Doe",
    "email": "john@college.edu",
    "phone": "9876543210"
  }
}
```

### Error Response (4xx/5xx)
```json
{
  "message": "Invalid credentials"
}
```

## Adding New API Endpoints

1. **Read this guide:** Check architecture and flow
2. **Create controller** in `backend/controllers/`
3. **Create route** in `backend/routes/`
4. **Add to server.js** to register route
5. **Create API service** in `src/services/api.js`
6. **Use in component** via service

## Performance Tips

1. Cache API responses when possible
2. Use React Query or SWR for data fetching
3. Implement pagination for large datasets
4. Add loading states in UI
5. Handle errors gracefully
6. Debounce API calls in search inputs

## Security Considerations

1. Never expose sensitive data in localStorage
2. Always validate tokens on backend
3. Use HTTPS in production
4. Implement rate limiting on backend
5. Validate all user inputs
6. Use environment variables for secrets
7. Keep dependencies updated
