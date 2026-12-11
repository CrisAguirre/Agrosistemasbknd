const express = require('express');
const router = express.Router();
const { registerUser, authUser, getUserProfile, guestLogin } = require('../controllers/authController');
const { seedCourseUsers } = require('../controllers/seedController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/guest', guestLogin);
router.post('/seed-curso', protect, seedCourseUsers);
router.get('/profile', protect, getUserProfile);

module.exports = router;
