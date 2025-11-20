// controllers/userController.js
const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// @desc    Get current user profile
// @route   GET /api/user/me
// @access  Private
exports.getMe = asyncHandler(async (req, res) => {
  // auth middleware attaches req.user
  res.json({ user: req.user });
});

// @desc    Setup or update profile (for Setup page)
// @route   POST /api/user/setup
// @access  Private
exports.setupProfile = asyncHandler(async (req, res) => {
  const { name, bio, avatarUrl, preferences } = req.body || {};

  // Minimal validation
  if (name && typeof name !== 'string') {
    res.status(400);
    throw new Error('Invalid name');
  }
  if (bio && typeof bio !== 'string') {
    res.status(400);
    throw new Error('Invalid bio');
  }

  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (name) user.name = name.trim();
  if (typeof bio !== 'undefined') user.bio = bio;
  if (typeof avatarUrl !== 'undefined') user.avatarUrl = avatarUrl;
  if (typeof preferences !== 'undefined' && typeof preferences === 'object') {
    user.preferences = { ...user.preferences, ...preferences };
  }

  // mark profile complete if some fields are present (simple logic)
  user.isProfileCompleted = !!(user.name && (user.bio || user.avatarUrl || Object.keys(user.preferences || {}).length));

  await user.save();

  res.json({ user: user.toJSON() });
});

// @desc    Update profile fields (MyProfile page update)
// @route   PUT /api/user/me
// @access  Private
exports.updateProfile = asyncHandler(async (req, res) => {
  const { name, bio, avatarUrl, preferences } = req.body || {};

  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (name) {
    if (typeof name !== 'string' || !name.trim()) {
      res.status(400);
      throw new Error('Invalid name');
    }
    user.name = name.trim();
  }

  if (typeof bio !== 'undefined') {
    if (typeof bio !== 'string') {
      res.status(400);
      throw new Error('Invalid bio');
    }
    user.bio = bio;
  }

  if (typeof avatarUrl !== 'undefined') {
    user.avatarUrl = avatarUrl;
  }

  if (typeof preferences !== 'undefined' && typeof preferences === 'object') {
    user.preferences = { ...user.preferences, ...preferences };
  }

  await user.save();

  res.json({ user: user.toJSON() });
});
