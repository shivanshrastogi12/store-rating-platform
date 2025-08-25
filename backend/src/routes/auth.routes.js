const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { registerValidation, loginValidation } = require('../validators/auth');
const { handleValidationErrors } = require('../middleware/validation');

// Public routes
router.post('/register', 
  registerValidation,
  handleValidationErrors,
  authController.register
);

router.post('/login',
  loginValidation,
  handleValidationErrors,
  authController.login
);

router.post('/refresh',
  authController.refreshToken
);

module.exports = router;
