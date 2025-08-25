const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authenticate, authorize } = require('../middleware/auth');
const { registerValidation } = require('../validators/auth');
const { createStoreValidation } = require('../validators/store');
const { handleValidationErrors } = require('../middleware/validation');
const { body } = require('express-validator');

// All routes require admin authentication
router.use(authenticate);
router.use(authorize('admin'));

// Dashboard statistics
router.get('/dashboard-stats', adminController.getDashboardStats);

// User management
router.get('/users', adminController.getUsers);

router.post('/users',
  [
    ...registerValidation,
    body('role')
      .isIn(['admin', 'user', 'store_owner'])
      .withMessage('Invalid role')
  ],
  handleValidationErrors,
  adminController.createUser
);

// Store management
router.get('/stores', adminController.getStoresAdmin);

router.post('/stores',
  createStoreValidation,
  handleValidationErrors,
  adminController.createStore
);

module.exports = router;
