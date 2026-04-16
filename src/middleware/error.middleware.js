const AppError = require('../utils/appError');

function notFound(req, res, next) {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
}


function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  // Avoid leaking implementation details. In production, we keep messages generic for 500s.
  const isProd = process.env.NODE_ENV === 'production';
  const safeMessage =
    statusCode === 500 && isProd ? 'Internal server error' : err.message || 'Something went wrong';

  res.status(statusCode).json({
    success: false,
    message: safeMessage,
    data: null
  });
}

module.exports = { notFound, errorHandler };
