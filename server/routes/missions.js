const express = require('express');
const router = express.Router();
const { getMissions, startMission, completeMission, abandonMission, seedMissions } = require('../controllers/missionController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getMissions);
router.post('/seed', seedMissions);
router.post('/abandon', protect, abandonMission);
router.post('/:id/start', protect, startMission);
router.post('/:id/complete', protect, completeMission);

module.exports = router;
