// routes/user.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getMe, setupProfile, updateProfile } = require('../controllers/userController');

// GET current user profile
// GET /api/user/me
router.get('/me', auth, getMe);

// POST /api/user/setup -> complete profile after signup
router.post('/setup', auth, setupProfile);

// PUT /api/user/me -> update profile fields
router.put('/me', auth, updateProfile);

module.exports = router;
