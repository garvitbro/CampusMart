const jwt = require('jsonwebtoken');
const { errorResponse } = require('../utils/response');
const { User } = require('../models');

/**
 * Protect routes — extract and verify JWT from httpOnly cookie.
 */
const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return errorResponse(res, 'Not authenticated. Please log in.', 401);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ['password'] },
    });

    if (!user) {
      return errorResponse(res, 'User no longer exists.', 401);
    }

    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return errorResponse(res, 'Invalid or expired token. Please log in again.', 401);
    }
    next(err);
  }
};

/**
 * Optional auth — attaches user if token exists, but doesn't block.
 */
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password'] },
      });
    }
  } catch {
    // Token invalid — that's fine, just no user attached
  }
  next();
};

module.exports = { protect, optionalAuth };
