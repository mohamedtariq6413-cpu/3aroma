const mongoose = require('mongoose');

const MissionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: {
    type: String,
    enum: ['hack', 'stealth', 'combat', 'recon', 'heist'],
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard', 'legendary'],
    default: 'easy',
  },
  // Requirements
  minLevel: { type: Number, default: 1 },
  requiredStats: {
    strength: { type: Number, default: 0 },
    agility: { type: Number, default: 0 },
    hacking: { type: Number, default: 0 },
    stealth: { type: Number, default: 0 },
  },
  // Rewards
  xpReward: { type: Number, required: true },
  creditsReward: { type: Number, required: true },
  itemRewards: [{
    name: String,
    type: String,
    rarity: String,
    chance: Number, // 0-100 drop chance
  }],
  // Mission details
  duration: { type: Number, default: 60 }, // seconds to complete
  location: { type: String, default: 'Neo-Cairo' },
  objectives: [{ text: String, completed: { type: Boolean, default: false } }],
  lore: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
  isRepeatable: { type: Boolean, default: true },
  // Tracking
  completedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  totalCompletions: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Mission', MissionSchema);
