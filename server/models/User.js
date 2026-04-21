const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters'],
    maxlength: [20, 'Username cannot exceed 20 characters'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false,
  },
  // Game Data
  character: {
    type: String,
    enum: ['phantom', 'nova', 'vex', 'raze'],
    default: 'phantom',
  },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  xpToNextLevel: { type: Number, default: 100 },
  credits: { type: Number, default: 500 },
  rank: {
    type: String,
    enum: ['Rookie', 'Street Runner', 'Mercenary', 'Elite', 'Phantom', 'Legend'],
    default: 'Rookie',
  },
  // Stats
  stats: {
    strength: { type: Number, default: 10 },
    agility: { type: Number, default: 10 },
    hacking: { type: Number, default: 10 },
    stealth: { type: Number, default: 10 },
  },
  // Inventory
  inventory: [{
    itemId: String,
    name: String,
    type: { type: String, enum: ['weapon', 'armor', 'implant', 'consumable'] },
    rarity: { type: String, enum: ['common', 'rare', 'epic', 'legendary'] },
    stats: mongoose.Schema.Types.Mixed,
    equippedSlot: String,
  }],
  // Missions
  completedMissions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Mission' }],
  activeMission: { type: mongoose.Schema.Types.ObjectId, ref: 'Mission', default: null },
  // Social
  guildId: { type: mongoose.Schema.Types.ObjectId, ref: 'Guild', default: null },
  friends: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  // Meta
  isOnline: { type: Boolean, default: false },
  lastSeen: { type: Date, default: Date.now },
  avatar: { type: String, default: '' },
  bio: { type: String, default: '', maxlength: 200 },
  totalMissionsCompleted: { type: Number, default: 0 },
  totalKills: { type: Number, default: 0 },
}, { timestamps: true });

// Hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Check password
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Add XP and handle level up
UserSchema.methods.addXP = function (amount) {
  this.xp += amount;
  const levelUps = [];

  while (this.xp >= this.xpToNextLevel) {
    this.xp -= this.xpToNextLevel;
    this.level += 1;
    this.xpToNextLevel = Math.floor(this.xpToNextLevel * 1.5);
    this.credits += 200;

    // Update rank based on level
    if (this.level >= 50) this.rank = 'Legend';
    else if (this.level >= 30) this.rank = 'Phantom';
    else if (this.level >= 20) this.rank = 'Elite';
    else if (this.level >= 10) this.rank = 'Mercenary';
    else if (this.level >= 5) this.rank = 'Street Runner';

    levelUps.push(this.level);
  }

  return levelUps; // returns array of new levels reached
};

module.exports = mongoose.model('User', UserSchema);
