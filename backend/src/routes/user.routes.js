const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middleware/auth');
const { updatePasswordValidation } = require('../validators/auth');
const { handleValidationErrors } = require('../middleware/validation');

// All routes require authentication
router.use(authenticate);

// Get current user profile
router.get('/me', userController.getCurrentUser);

// Update password
router.put('/password',
  updatePasswordValidation,
  handleValidationErrors,
  userController.updatePassword
);

// Get user's ratings
router.get('/ratings', userController.getUserRatings);

module.exports = router;
