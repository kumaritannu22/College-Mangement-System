import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB, sequelize } from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import teacherRoutes from './routes/teacherRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'], // React frontend URLs
  credentials: true,
}));
app.use(express.json());

// Try to connect to MongoDB. If connection fails, fall back to mock-data mode.
let serverMode = 'mock-data';

(async () => {
  try {
    await connectDB();
    await sequelize.sync();
    serverMode = 'db';
    console.log('✅ Running with SQL database persistence');
  } catch (err) {
    console.warn('⚠️ Could not connect or sync SQL database, continuing in mock-data mode. Error:', err.message);
  }
})();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running', mode: serverMode });
});

// Error handler middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📝 API Base URL: http://localhost:${PORT}/api`);
  console.log(`🔐 Test Credentials:`);
  console.log(`   Student: john_student / pass123`);
  console.log(`   Teacher: prof_sharma / teach123`);
});
