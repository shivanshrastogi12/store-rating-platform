const express = require('express');
const router = express.Router();
const storeController = require('../controllers/store.controller');
const { authenticate, optionalAuth } = require('../middleware/auth');
const { getStoresValidation, rateStoreValidation } = require('../validators/store');
const { handleValidationErrors } = require('../middleware/validation');

// Get all stores (authentication optional for user rating)
router.get('/',
  optionalAuth,
  getStoresValidation,
  handleValidationErrors,
  storeController.getStores
);

// Get single store details
router.get('/:id',
  optionalAuth,
  storeController.getStore
);

// Rate a store (requires authentication)
router.post('/:storeId/rate',
  authenticate,
  rateStoreValidation,
  handleValidationErrors,
  storeController.rateStore
);

module.exports = router;
