const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const { User } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const { sendWelcomeEmail } = require('../utils/email');

/**
 * Generate JWT token and set as httpOnly cookie.
 */
const sendTokenCookie = (user, statusCode, res, message) => {
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  };

  res.cookie('token', token, cookieOptions);

  // Remove password from output
  const userData = user.toJSON();
  delete userData.password;

  return successResponse(res, { user: userData }, message, statusCode);
};

/**
 * POST /api/auth/register
 */
const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return errorResponse(res, errors.array().map((e) => e.msg).join(', '), 400);
    }

    const { name, email, password, batch_year, branch, hostel, phone } = req.body;

    // Check if user already exists
    const existingUser = await User.scope('withPassword').findOne({ where: { email } });
    if (existingUser) {
      return errorResponse(res, 'An account with this email already exists.', 409);
    }

    const user = await User.create({
      name,
      email,
      password,
      batch_year,
      branch,
      hostel,
      phone,
    });

    // Send welcome email (non-blocking)
    sendWelcomeEmail(user).catch(() => {});

    return sendTokenCookie(user, 201, res, 'Registration successful!');
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/login
 */
const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return errorResponse(res, errors.array().map((e) => e.msg).join(', '), 400);
    }

    const { email, password } = req.body;

    // Find user WITH password
    const user = await User.scope('withPassword').findOne({ where: { email } });
    if (!user) {
      return errorResponse(res, 'Invalid email or password.', 401);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid email or password.', 401);
    }

    return sendTokenCookie(user, 200, res, 'Login successful!');
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/logout
 */
const logout = (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  return successResponse(res, {}, 'Logged out successfully.');
};

/**
 * GET /api/auth/me
 */
const getMe = (req, res) => {
  return successResponse(res, { user: req.user }, 'Current user.');
};

module.exports = { register, login, logout, getMe };
