const express = require('express');
const router = express.Router();
const { getUserProfile, updateBio, getLeaderboard, getOnlineCount } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/leaderboard', protect, getLeaderboard);
router.get('/online', protect, getOnlineCount);
router.put('/bio', protect, updateBio);
router.get('/:id', protect, getUserProfile);

module.exports = router;
