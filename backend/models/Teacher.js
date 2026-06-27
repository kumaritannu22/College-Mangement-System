import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Teacher = sequelize.define('Teacher', {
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
  employeeId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  department: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  designation: {
    type: DataTypes.ENUM('Assistant Professor', 'Associate Professor', 'Professor', 'Lecturer'),
    allowNull: false,
  },
  subjects: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  experience: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  classesToday: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  taughtCourses: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
}, {
  timestamps: true,
});

export default Teacher;
