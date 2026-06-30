const { body } = require('express-validator');

const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 100 })
    .withMessage('Name must be under 100 characters'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Valid email is required')
    .custom((value) => {
      const domain = process.env.ALLOWED_EMAIL_DOMAIN || 'iiitd.ac.in';
      if (!value.endsWith(`@${domain}`)) {
        throw new Error(`Email must end with @${domain}`);
      }
      return true;
    }),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('batch_year')
    .notEmpty()
    .withMessage('Batch year is required')
    .isInt({ min: 2000, max: 2100 })
    .withMessage('Invalid batch year'),
  body('branch')
    .trim()
    .notEmpty()
    .withMessage('Branch is required'),
];

const loginValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Valid email is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
];

const listingValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 200 })
    .withMessage('Title must be under 200 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('condition')
    .isIn(['New', 'Like New', 'Good', 'Fair'])
    .withMessage('Invalid condition'),
  body('category')
    .isIn(['Books', 'Electronics', 'Furniture', 'Cycles', 'Clothing', 'Stationery', 'Other'])
    .withMessage('Invalid category'),
];

const updateProfileValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Name must be under 100 characters'),
  body('hostel')
    .optional()
    .trim(),
  body('branch')
    .optional()
    .trim(),
  body('phone')
    .optional()
    .trim()
    .matches(/^[0-9]{10}$/)
    .withMessage('Phone must be a 10-digit number'),
];

const changePasswordValidation = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters'),
];

module.exports = {
  registerValidation,
  loginValidation,
  listingValidation,
  updateProfileValidation,
  changePasswordValidation,
};
