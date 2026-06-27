import { DataTypes } from 'sequelize';
import bcryptjs from 'bcryptjs';
import { sequelize } from '../config/db.js';

const User = sequelize.define('User', {
  _id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      len: [3, 50],
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [6, 100],
    },
  },
  role: {
    type: DataTypes.ENUM('student', 'teacher', 'admin'),
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '',
  },
}, {
  hooks: {
    beforeSave: async (user) => {
      if (user.changed('password')) {
        try {
          const salt = await bcryptjs.genSalt(10);
          user.password = await bcryptjs.hash(user.password, salt);
        } catch (error) {
          throw new Error('Error hashing password: ' + error.message);
        }
      }
    },
  },
  timestamps: true, // Automatically manages createdAt and updatedAt
});

// Compare password method
User.prototype.comparePassword = async function (enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

export default User;
