const express = require('express');
const router = express.Router();
const ownerController = require('../controllers/owner.controller');
const { authenticate, authorize } = require('../middleware/auth');

// All routes require store owner authentication
router.use(authenticate);
router.use(authorize('store_owner'));

// Get owner dashboard
router.get('/dashboard', ownerController.getDashboard);

// Get ratings for a specific store
router.get('/stores/:storeId/ratings', ownerController.getStoreRatings);

module.exports = router;
