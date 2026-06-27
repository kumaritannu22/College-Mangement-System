import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Course = sequelize.define('Course', {
  _id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  courseCode: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  courseName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  instructor: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'Teachers',
      key: '_id',
    },
  },
  semester: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 1,
      max: 8,
    },
  },
  credits: {
    type: DataTypes.INTEGER,
    defaultValue: 4,
  },
  capacity: {
    type: DataTypes.INTEGER,
    defaultValue: 60,
  },
  enrolledStudents: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
}, {
  timestamps: true,
});

export default Course;
