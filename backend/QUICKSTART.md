## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up MongoDB:**
   - Option A: Run local MongoDB (mongod)
   - Option B: Use MongoDB Atlas (free tier available)
   - Update `.env` with your MongoDB URI

3. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

4. **Seed database with initial data:**
   ```bash
   node seed.js
   ```

5. **Start development server:**
   ```bash
   npm run dev
   ```

6. **Test the API:**
   - Open http://localhost:5000/api/health
   - Login at http://localhost:5173 (frontend)

## Default Test Users

After running `node seed.js`, you can login with:

**Student:**
- Username: `john_student`
- Password: `pass123`

**Teacher:**  
- Username: `prof_sharma`
- Password: `teach123`

## API Testing

Use Postman or curl to test endpoints:

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john_student","password":"pass123","role":"student"}'

# Get Profile (replace with your token)
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get Student Stats
curl -X GET http://localhost:5000/api/students/stats \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get Teacher Stats  
curl -X GET http://localhost:5000/api/teachers/stats \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## MongoDB Connection Issues

If you get connection errors:

1. Ensure MongoDB is running
2. Check the MONGODB_URI in .env
3. For MongoDB Atlas:
   - Check IP whitelist settings
   - Ensure network access is enabled
   - Verify username and password
4. Check MongoDB logs for details

## Port Conflicts

If port 5000 is already in use:

1. Find process using port 5000:
   ```bash
   lsof -i :5000  # Mac/Linux
   netstat -tuln | grep 5000  # Linux
   ```

2. Kill the process or change PORT in .env

## Next Steps

- Review API endpoints in README.md
- Check controllers for business logic
- Modify models to add more fields
- Add validation rules
- Implement additional features
