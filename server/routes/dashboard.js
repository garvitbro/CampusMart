const router = require('express').Router();
const { getMyListings, getStats } = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');

router.get('/listings', protect, getMyListings);
router.get('/stats', protect, getStats);

module.exports = router;
