const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// @desc    Register new user
// @route   POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { username, email, password, character } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please fill all fields' });
    }

    // Set starter stats based on character
    const characterStats = {
      phantom: { strength: 8, agility: 14, hacking: 12, stealth: 16 },
      nova:    { strength: 12, agility: 10, hacking: 18, stealth: 10 },
      vex:     { strength: 16, agility: 12, hacking: 8, stealth: 14 },
      raze:    { strength: 18, agility: 16, hacking: 6, stealth: 10 },
    };

    const selectedChar = character || 'phantom';
    const stats = characterStats[selectedChar] || characterStats.phantom;

    const user = await User.create({
      username,
      email,
      password,
      character: selectedChar,
      stats,
      inventory: [
        {
          itemId: 'starter_weapon',
          name: 'Rusty Street Blade',
          type: 'weapon',
          rarity: 'common',
          stats: { damage: 15 },
        },
      ],
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        character: user.character,
        level: user.level,
        xp: user.xp,
        xpToNextLevel: user.xpToNextLevel,
        credits: user.credits,
        rank: user.rank,
        stats: user.stats,
        inventory: user.inventory,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Update online status
    user.isOnline = true;
    user.lastSeen = new Date();
    await user.save();

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        character: user.character,
        level: user.level,
        xp: user.xp,
        xpToNextLevel: user.xpToNextLevel,
        credits: user.credits,
        rank: user.rank,
        stats: user.stats,
        inventory: user.inventory,
        totalMissionsCompleted: user.totalMissionsCompleted,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate('completedMissions', 'title type difficulty');
    res.json({
      success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        character: user.character,
        level: user.level,
        xp: user.xp,
        xpToNextLevel: user.xpToNextLevel,
        credits: user.credits,
        rank: user.rank,
        stats: user.stats,
        inventory: user.inventory,
        completedMissions: user.completedMissions,
        totalMissionsCompleted: user.totalMissionsCompleted,
        totalKills: user.totalKills,
        bio: user.bio,
        isOnline: user.isOnline,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Logout
// @route   POST /api/auth/logout
const logout = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { isOnline: false, lastSeen: new Date() });
    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getMe, logout };
