const express = require('express');
const asyncHandler = require('../middleware/async.middleware');
const authController = require('../controllers/auth.controller');

const router = express.Router();


// POST /api/v1/auth/login
router.post('/login', asyncHandler(authController.login));

module.exports = router;
