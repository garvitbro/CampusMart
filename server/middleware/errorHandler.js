const { errorResponse } = require('../utils/response');

/**
 * Global error handler middleware.
 * Catches all unhandled errors and sends consistent JSON responses.
 */
const errorHandler = (err, req, res, _next) => {
  console.error('[Error]', err.message);

  // Multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return errorResponse(res, 'File too large. Maximum size is 5MB.', 400);
  }
  if (err.code === 'LIMIT_FILE_COUNT') {
    return errorResponse(res, 'Too many files. Maximum is 4 images.', 400);
  }
  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    return errorResponse(res, 'Unexpected file field.', 400);
  }

  // Sequelize validation errors
  if (err.name === 'SequelizeValidationError') {
    const messages = err.errors.map((e) => e.message);
    return errorResponse(res, messages.join(', '), 400);
  }

  // Sequelize unique constraint
  if (err.name === 'SequelizeUniqueConstraintError') {
    const field = err.errors?.[0]?.path || 'field';
    return errorResponse(res, `A record with this ${field} already exists.`, 409);
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return errorResponse(res, 'Invalid token.', 401);
  }
  if (err.name === 'TokenExpiredError') {
    return errorResponse(res, 'Token expired.', 401);
  }

  // Default
  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'development'
      ? err.message
      : 'Internal server error';

  return errorResponse(res, message, statusCode);
};

module.exports = errorHandler;
