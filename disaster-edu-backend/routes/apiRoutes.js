const express = require('express');
const router = express.Router();
const { getDrills, getModules, getAlerts, getContacts } = require('../controllers/apiController');
const { protect } = require('../middleware/authMiddleware');

router.get('/drills', protect, getDrills);
router.get('/modules', protect, getModules);
router.get('/alerts', getAlerts);
router.get('/contacts', getContacts);

module.exports = router;
