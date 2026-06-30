const router = require('express').Router();
const { getUser, updateProfile, changePassword } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { updateProfileValidation, changePasswordValidation } = require('../utils/validators');

router.get('/:id', getUser);
router.put('/profile', protect, updateProfileValidation, updateProfile);
router.put('/password', protect, changePasswordValidation, changePassword);

module.exports = router;
