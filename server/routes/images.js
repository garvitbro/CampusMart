const router = require('express').Router({ mergeParams: true });
const { uploadImages, deleteImage } = require('../controllers/imageController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', protect, upload.array('images', 4), uploadImages);
router.delete('/:imageId', protect, deleteImage);

module.exports = router;
