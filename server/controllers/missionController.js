const Mission = require('../models/Mission');
const User = require('../models/User');

// @desc    Get all missions (filtered by user level)
// @route   GET /api/missions
const getMissions = async (req, res, next) => {
  try {
    const user = req.user;
    const missions = await Mission.find({
      isActive: true,
      minLevel: { $lte: user.level },
    }).sort({ difficulty: 1, minLevel: 1 });

    // Mark which ones are completed by user
    const missionsWithStatus = missions.map(m => ({
      ...m.toObject(),
      isCompleted: user.completedMissions.includes(m._id.toString()),
      isActive: user.activeMission?.toString() === m._id.toString(),
    }));

    res.json({ success: true, missions: missionsWithStatus });
  } catch (error) {
    next(error);
  }
};

// @desc    Start a mission
// @route   POST /api/missions/:id/start
const startMission = async (req, res, next) => {
  try {
    const mission = await Mission.findById(req.params.id);
    if (!mission) return res.status(404).json({ success: false, message: 'Mission not found' });

    const user = req.user;

    if (user.level < mission.minLevel) {
      return res.status(400).json({ success: false, message: `You need to be level ${mission.minLevel} to start this mission` });
    }

    if (user.activeMission) {
      return res.status(400).json({ success: false, message: 'You already have an active mission' });
    }

    user.activeMission = mission._id;
    await user.save();

    res.json({ success: true, message: 'Mission started!', mission });
  } catch (error) {
    next(error);
  }
};

// @desc    Complete a mission
// @route   POST /api/missions/:id/complete
const completeMission = async (req, res, next) => {
  try {
    const mission = await Mission.findById(req.params.id);
    if (!mission) return res.status(404).json({ success: false, message: 'Mission not found' });

    const user = req.user;

    if (user.activeMission?.toString() !== mission._id.toString()) {
      return res.status(400).json({ success: false, message: 'This is not your active mission' });
    }

    // Calculate rewards (with random bonus)
    const bonusMultiplier = 1 + Math.random() * 0.3; // up to 30% bonus
    const xpGained = Math.floor(mission.xpReward * bonusMultiplier);
    const creditsGained = Math.floor(mission.creditsReward * bonusMultiplier);

    // Add rewards
    const levelUps = user.addXP(xpGained);
    user.credits += creditsGained;
    user.activeMission = null;
    user.totalMissionsCompleted += 1;

    if (!user.completedMissions.includes(mission._id)) {
      user.completedMissions.push(mission._id);
    }

    // Check for item drop
    let itemDropped = null;
    if (mission.itemRewards && mission.itemRewards.length > 0) {
      for (const reward of mission.itemRewards) {
        if (Math.random() * 100 < reward.chance) {
          itemDropped = reward;
          user.inventory.push({
            itemId: `item_${Date.now()}`,
            name: reward.name,
            type: reward.type,
            rarity: reward.rarity,
          });
          break;
        }
      }
    }

    // Update mission stats
    mission.totalCompletions += 1;
    if (!mission.completedBy.includes(user._id)) {
      mission.completedBy.push(user._id);
    }

    await Promise.all([user.save(), mission.save()]);

    res.json({
      success: true,
      message: 'Mission completed!',
      rewards: {
        xp: xpGained,
        credits: creditsGained,
        itemDropped,
        levelUps,
      },
      user: {
        level: user.level,
        xp: user.xp,
        xpToNextLevel: user.xpToNextLevel,
        credits: user.credits,
        rank: user.rank,
        inventory: user.inventory,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Abandon active mission
// @route   POST /api/missions/abandon
const abandonMission = async (req, res, next) => {
  try {
    const user = req.user;
    user.activeMission = null;
    await user.save();
    res.json({ success: true, message: 'Mission abandoned' });
  } catch (error) {
    next(error);
  }
};

// @desc    Seed default missions (admin use)
// @route   POST /api/missions/seed
const seedMissions = async (req, res, next) => {
  try {
    await Mission.deleteMany({});

    const missions = [
      // Easy
      {
        title: 'Street Recon',
        description: 'Scout the Zamalek district for Corp patrol routes. Stay hidden, gather intel.',
        type: 'recon', difficulty: 'easy', minLevel: 1,
        xpReward: 50, creditsReward: 100, duration: 30,
        location: 'Zamalek District',
        lore: 'The Corps have been increasing patrols. Someone needs to find out why.',
        objectives: [{ text: 'Reach the observation point' }, { text: 'Document patrol timings' }, { text: 'Return safely' }],
        itemRewards: [{ name: 'Data Chip', type: 'consumable', rarity: 'common', chance: 40 }],
      },
      {
        title: 'Alley Ambush',
        description: 'Eliminate a Corp informant spotted in the old market district.',
        type: 'combat', difficulty: 'easy', minLevel: 1,
        xpReward: 75, creditsReward: 150, duration: 45,
        location: 'Old Cairo Market',
        lore: 'This rat has been selling our brothers out. Time to send a message.',
        objectives: [{ text: 'Locate the target' }, { text: 'Eliminate without witnesses' }],
        itemRewards: [{ name: 'Street Pistol', type: 'weapon', rarity: 'common', chance: 25 }],
      },
      {
        title: 'Ghost Signal',
        description: 'Intercept encrypted Corp communications from a relay tower.',
        type: 'hack', difficulty: 'easy', minLevel: 1,
        xpReward: 80, creditsReward: 120, duration: 40,
        location: 'Communications Tower 7',
        lore: 'The signal carries Corp coordinates. We need that data.',
        objectives: [{ text: 'Access the tower terminal' }, { text: 'Decrypt the signal' }, { text: 'Download without trace' }],
        itemRewards: [{ name: 'Hacking Tool Mk1', type: 'weapon', rarity: 'common', chance: 30 }],
      },
      // Medium
      {
        title: 'Shadow Market Heist',
        description: 'Break into a Corp black market warehouse and steal experimental tech.',
        type: 'heist', difficulty: 'medium', minLevel: 5,
        xpReward: 200, creditsReward: 400, duration: 90,
        location: 'Industrial Zone, Helwan',
        lore: 'NeoCorp stores illegal enhancements here. The tech could change everything.',
        objectives: [{ text: 'Bypass warehouse security' }, { text: 'Locate the tech vault' }, { text: 'Steal without triggering alarms' }, { text: 'Escape before backup arrives' }],
        itemRewards: [{ name: 'Neural Implant Mk2', type: 'implant', rarity: 'rare', chance: 35 }],
      },
      {
        title: 'Phantom Protocol',
        description: 'Infiltrate a Corp executive gala and plant a tracking device.',
        type: 'stealth', difficulty: 'medium', minLevel: 5,
        xpReward: 220, creditsReward: 350, duration: 120,
        location: 'NeoCorp Towers, New Cairo',
        lore: 'Director Karim Hassan is laundering Corp funds through dummy accounts. We need proof.',
        objectives: [{ text: 'Acquire disguise' }, { text: 'Enter the gala undetected' }, { text: 'Plant tracker on Hassan' }, { text: 'Exit without being identified' }],
        itemRewards: [{ name: 'Stealth Suit', type: 'armor', rarity: 'rare', chance: 30 }],
      },
      {
        title: 'Core Breach',
        description: 'Hack into NeoCorp\'s central data hub and extract classified files.',
        type: 'hack', difficulty: 'medium', minLevel: 8,
        xpReward: 280, creditsReward: 500, duration: 100,
        location: 'NeoCorp Data Hub, Smart Village',
        lore: 'The files contain evidence of illegal neural experiments on civilians.',
        objectives: [{ text: 'Gain remote access' }, { text: 'Navigate ICE defenses' }, { text: 'Extract target files' }, { text: 'Wipe access logs' }],
        itemRewards: [{ name: 'ICE Breaker', type: 'weapon', rarity: 'rare', chance: 40 }],
      },
      // Hard
      {
        title: 'Red Zone Raid',
        description: 'Lead an assault on a fortified Corp outpost to liberate captured runners.',
        type: 'combat', difficulty: 'hard', minLevel: 15,
        xpReward: 600, creditsReward: 1200, duration: 180,
        location: 'Corp Outpost Delta, Sinai',
        lore: 'Twelve of our people are being held. We leave no one behind.',
        objectives: [{ text: 'Breach outer defenses' }, { text: 'Neutralize security forces' }, { text: 'Reach the detention block' }, { text: 'Free all prisoners' }, { text: 'Survive extraction' }],
        itemRewards: [{ name: 'Plasma Rifle', type: 'weapon', rarity: 'epic', chance: 50 }],
      },
      {
        title: 'The Specter Job',
        description: 'Steal the experimental Specter AI core from a moving Corp convoy.',
        type: 'heist', difficulty: 'hard', minLevel: 20,
        xpReward: 800, creditsReward: 1600, duration: 200,
        location: 'Desert Highway, Cairo-Alex Road',
        lore: 'Specter is a rogue AI that can break any security system. Corp wants it buried. We want it free.',
        objectives: [{ text: 'Intercept the convoy' }, { text: 'Disable escort vehicles' }, { text: 'Extract the Specter core' }, { text: 'Avoid Corp helicopters' }],
        itemRewards: [{ name: 'Specter Fragment', type: 'implant', rarity: 'epic', chance: 60 }],
      },
      // Legendary
      {
        title: 'God Protocol',
        description: 'Infiltrate NeoCorp HQ and shut down the God Protocol - a system that controls all neural implants in the city.',
        type: 'hack', difficulty: 'legendary', minLevel: 30,
        xpReward: 2000, creditsReward: 5000, duration: 300,
        location: 'NeoCorp Citadel, New Administrative Capital',
        lore: 'They built a kill switch for every implanted citizen. 40 million people. This ends tonight.',
        objectives: [{ text: 'Infiltrate the Citadel' }, { text: 'Reach the Core Server Room' }, { text: 'Defeat Director AI' }, { text: 'Execute God Protocol shutdown' }, { text: 'Escape before building lockdown' }],
        itemRewards: [{ name: 'Ghost Chip Omega', type: 'implant', rarity: 'legendary', chance: 75 }],
      },
    ];

    await Mission.insertMany(missions);
    res.json({ success: true, message: `${missions.length} missions seeded successfully` });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMissions, startMission, completeMission, abandonMission, seedMissions };
