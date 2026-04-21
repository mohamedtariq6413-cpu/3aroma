const User = require('../models/User');

// @desc    Get user profile
// @route   GET /api/users/:id
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// @desc    Update bio
// @route   PUT /api/users/bio
const updateBio = async (req, res, next) => {
  try {
    const { bio } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { bio },
      { new: true, runValidators: true }
    );
    res.json({ success: true, bio: user.bio });
  } catch (error) {
    next(error);
  }
};

// @desc    Get leaderboard
// @route   GET /api/users/leaderboard
const getLeaderboard = async (req, res, next) => {
  try {
    const users = await User.find()
      .select('username character level rank totalMissionsCompleted credits createdAt')
      .sort({ level: -1, totalMissionsCompleted: -1 })
      .limit(20);
    res.json({ success: true, users });
  } catch (error) {
    next(error);
  }
};

// @desc    Get online users count
// @route   GET /api/users/online
const getOnlineCount = async (req, res, next) => {
  try {
    const count = await User.countDocuments({ isOnline: true });
    res.json({ success: true, count });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUserProfile, updateBio, getLeaderboard, getOnlineCount };
