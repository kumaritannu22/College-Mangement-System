import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Student = sequelize.define('Student', {
  _id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    unique: true,
    references: {
      model: 'Users',
      key: '_id',
    },
  },
  rollNo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  branch: {
    type: DataTypes.ENUM('Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Electrical'),
    allowNull: false,
  },
  semester: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 8,
    },
  },
  cgpa: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    validate: {
      min: 0,
      max: 10,
    },
  },
  attendance: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
    validate: {
      min: 0,
      max: 100,
    },
  },
  subjects: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  enrolledCourses: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
}, {
  timestamps: true,
});

export default Student;
