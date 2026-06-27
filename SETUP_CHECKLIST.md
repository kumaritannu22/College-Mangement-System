# ✅ College Management System - Setup Checklist

## Pre-Setup Requirements

- [ ] Node.js installed (v14+) - Check: `node -v`
- [ ] npm installed - Check: `npm -v`
- [ ] MongoDB installed/accessible
- [ ] Git installed (optional)
- [ ] Text editor or IDE ready
- [ ] Terminal/Command Prompt ready

## Backend Setup

### Installation
- [ ] Navigate to `backend` folder
- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env`
- [ ] Verify MongoDB URI in `.env`

### Database Setup
- [ ] Start MongoDB service
- [ ] Run `node seed.js` to populate test data
- [ ] Verify database connection

### Verification
- [ ] Run `npm run dev` in backend
- [ ] Check for "VITE v7.3.1 ready" message
- [ ] Verify server running on port 5000
- [ ] Test health check: `curl http://localhost:5000/api/health`

## Frontend Setup

### Installation
- [ ] Navigate to `collegeManagementSystem` folder
- [ ] Run `npm install`
- [ ] Verify no errors during installation

### Verification
- [ ] Run `npm run dev` in frontend (new terminal)
- [ ] Check for "Vite v7.3.1 ready" message
- [ ] Verify server running on port 5173
- [ ] Browser automatically opens or navigate to `http://localhost:5173`

## Testing

### Login Test
- [ ] Navigate to login page
- [ ] Select "Student" role
- [ ] Enter `john_student` as username
- [ ] Enter `pass123` as password
- [ ] Click Login
- [ ] Should redirect to student dashboard

### Alternative Login
- [ ] Select "Teacher" role
- [ ] Enter `prof_sharma` as username
- [ ] Enter `teach123` as password
- [ ] Click Login
- [ ] Should redirect to teacher dashboard

### Dashboard Verification
- [ ] Can see user information
- [ ] Can see role-specific content
- [ ] Can navigate between pages
- [ ] Layout displays correctly

## API Testing (Optional)

### Using Postman or curl
- [ ] Test `/api/auth/login` endpoint
- [ ] Receive valid JWT token
- [ ] Store token from response
- [ ] Test `/api/students/stats` with token
- [ ] Verify data returned correctly
- [ ] Test `/api/teachers/stats` with token
- [ ] All endpoints return expected data

## Troubleshooting

### If Backend Won't Start
- [ ] Check Node.js installation: `node -v`
- [ ] Check npm installation: `npm -v`
- [ ] Run `npm install` again
- [ ] Check for port 5000 conflicts
- [ ] Review .env file configuration
- [ ] Check MongoDB connection

### If Frontend Won't Start
- [ ] Check Node.js installation
- [ ] Run `npm install` in frontend folder
- [ ] Clear npm cache: `npm cache clean --force`
- [ ] Check for port 5173 conflicts
- [ ] Verify backend is running

### If Login Fails
- [ ] Ensure backend is running
- [ ] Run `node seed.js` to populate database
- [ ] Check browser console for errors (F12)
- [ ] Check backend logs for errors
- [ ] Verify credentials are correct

### If Can't Reach Backend
- [ ] Verify backend running on 5000
- [ ] Check API URL in `src/services/api.js`
- [ ] Verify CORS in `backend/server.js`
- [ ] Check network tab in browser DevTools

## Documentation Review

- [ ] Read SETUP_GUIDE.md
- [ ] Read INTEGRATION_GUIDE.md
- [ ] Read backend/README.md
- [ ] Read backend/QUICKSTART.md
- [ ] Understand project structure

## Configuration Options

### Changing Backend Port
- [ ] Edit `backend/.env`
- [ ] Change `PORT=5000` to desired port
- [ ] Update frontend API URL in `src/services/api.js`
- [ ] Restart backend

### Changing Frontend Port
- [ ] Edit `collegeManagementSystem/vite.config.js`
- [ ] Modify server port configuration
- [ ] Restart frontend

### Using MongoDB Atlas
- [ ] Create Atlas account
- [ ] Create cluster
- [ ] Get connection string
- [ ] Update `MONGODB_URI` in `.env`
- [ ] Restart backend

## Deployment (Future)

- [ ] Prepare backend for Heroku/Railway
- [ ] Update environment variables
- [ ] Test production configuration
- [ ] Deploy backend first
- [ ] Update frontend API URL
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Test production deployment

## Next Steps

- [ ] Start building new features
- [ ] Add new API endpoints
- [ ] Extend database models
- [ ] Improve user interface
- [ ] Add error handling
- [ ] Implement additional features
- [ ] Plan production deployment

## Useful Commands

```bash
# Backend
cd backend                    # Navigate to backend
npm install                   # Install dependencies
node seed.js                  # Seed database
npm run dev                   # Start development server
npm start                     # Start production server

# Frontend
cd collegeManagementSystem    # Navigate to frontend
npm install                   # Install dependencies
npm run dev                   # Start development server
npm run build                 # Build for production
npm run preview              # Preview production build
npm run lint                 # Run ESLint

# MongoDB
mongod                       # Start local MongoDB
mongo                        # Connect to MongoDB
```

## File Locations

```
collegeManagementSystem/     # Frontend project root
├── src/
│   ├── components/
│   ├── context/AuthContext.jsx
│   ├── services/api.js      # ← API configuration
│   └── main.jsx
├── package.json
└── vite.config.js

backend/                      # Backend project root
├── config/db.js             # ← Database configuration
├── models/                  # ← Data schemas
├── controllers/             # ← Business logic
├── routes/                  # ← API endpoints
├── middleware/              # ← Auth & errors
├── server.js               # ← Main server file
├── seed.js                 # ← Database seeding
├── package.json
├── .env                    # ← Environment variables
└── README.md              # ← API documentation
```

## Verification Checklist

At this point, you should have:

- [ ] Both servers running without errors
- [ ] Able to login with test credentials
- [ ] Dashboard displaying correctly
- [ ] API endpoints responding properly
- [ ] Database populated with test data
- [ ] No console errors in browser
- [ ] No errors in backend terminal

## ✅ Setup Complete!

If all checkboxes above are checked, your setup is complete and working!

**Next: Start building features and customizing the system!** 🚀

---

For detailed instructions, refer to:
- SETUP_GUIDE.md
- INTEGRATION_GUIDE.md
- README_BACKEND.md
- backend/README.md
