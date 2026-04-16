const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const AppError = require('../utils/appError');


function isValidEmail(email) {
  // Pragmatic RFC 5322-lite check; let your product’s requirements drive stricter rules if needed.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function signToken(userId) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new AppError('Server misconfigured', 500);

  const expiresIn = process.env.JWT_EXPIRES_IN || '1d';
  return jwt.sign({ sub: userId }, secret, { expiresIn });
}

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      throw new AppError('Email and password are required', 400);
    }

    if (!isValidEmail(email)) {
      throw new AppError('Invalid email format', 400);
    }

    // Select password explicitly because schema sets `select: false`.
    const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select(
      '+password'
    );

    // Important: same error message for “not found” and “bad password”.
    if (!user) {
      throw new AppError('Invalid credentials', 401);
    }

    const passwordOk = await user.comparePassword(String(password));
    if (!passwordOk) {
      throw new AppError('Invalid credentials', 401);
    }

    const token = signToken(user._id.toString());

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: user.toSafeJSON()
      }
    });
  } catch (err) {
    // Delegate to centralized error handler while still using try/catch in-controller.
    return next(err);
  }
};
