// models/User.js
const mongoose = require('mongoose');

const PreferencesSchema = new mongoose.Schema({
  // Example preferences structure (flexible)
  theme: { type: String, default: 'light' },
  style: { type: String, default: '' },
  // add more keys as needed
}, { _id: false });

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true,
    maxlength: 254
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
  },
  bio: { type: String, default: '' },
  avatarUrl: { type: String, default: '' },
  preferences: { type: PreferencesSchema, default: () => ({}) },
  isProfileCompleted: { type: Boolean, default: false },
}, {
  timestamps: true
});

// Remove password when converting to JSON
UserSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};

module.exports = mongoose.model('User', UserSchema);
