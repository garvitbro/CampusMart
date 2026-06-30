const router = require('express').Router();
const {
  getListings,
  getListing,
  createListing,
  updateListing,
  deleteListing,
  markSold,
} = require('../controllers/listingController');
const { protect, optionalAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { listingValidation } = require('../utils/validators');

router.get('/', getListings);
router.get('/:id', optionalAuth, getListing);
router.post('/', protect, upload.array('images', 4), listingValidation, createListing);
router.put('/:id', protect, listingValidation, updateListing);
router.delete('/:id', protect, deleteListing);
router.patch('/:id/sold', protect, markSold);

module.exports = router;
