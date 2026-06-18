const express = require('express');
const router = express.Router();
const { registerUser, loginUser, forgotPassword, getMe, changePassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.get('/profile', protect, getMe);
router.put('/profile/password', protect, changePassword);

module.exports = router;
