const router = require('express').Router();
const {
  expressInterest,
  removeInterest,
  getMyInterests,
  getListingInterests,
} = require('../controllers/interestController');
const { protect } = require('../middleware/auth');

router.get('/my', protect, getMyInterests);
router.post('/:listingId', protect, expressInterest);
router.delete('/:listingId', protect, removeInterest);
router.get('/:listingId', protect, getListingInterests);

module.exports = router;
