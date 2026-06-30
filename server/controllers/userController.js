const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');
const { User } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');

/**
 * GET /api/users/:id — Public profile (no password, no phone)
 */
const getUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: ['id', 'name', 'email', 'batch_year', 'branch', 'hostel', 'created_at'],
    });

    if (!user) {
      return errorResponse(res, 'User not found.', 404);
    }

    return successResponse(res, { user }, 'User profile.');
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/users/profile — Update own profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return errorResponse(res, errors.array().map((e) => e.msg).join(', '), 400);
    }

    const { name, hostel, branch, phone } = req.body;
    const user = await User.findByPk(req.user.id);

    if (name !== undefined) user.name = name;
    if (hostel !== undefined) user.hostel = hostel;
    if (branch !== undefined) user.branch = branch;
    if (phone !== undefined) user.phone = phone;

    await user.save();

    return successResponse(res, { user }, 'Profile updated.');
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/users/password — Change password
 */
const changePassword = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return errorResponse(res, errors.array().map((e) => e.msg).join(', '), 400);
    }

    const { currentPassword, newPassword } = req.body;

    // Get user with password
    const user = await User.scope('withPassword').findByPk(req.user.id);

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return errorResponse(res, 'Current password is incorrect.', 400);
    }

    user.password = newPassword; // Will be hashed by beforeUpdate hook
    await user.save();

    return successResponse(res, {}, 'Password changed successfully.');
  } catch (err) {
    next(err);
  }
};

module.exports = { getUser, updateProfile, changePassword };
