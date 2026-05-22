const express = require('express');
const router = express.Router();
const {
  getAvailableOrders,
  acceptOrder,
  updateLocation
} = require('../controllers/deliveryController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.get('/available-orders', protect, authorizeRoles('delivery', 'admin'), getAvailableOrders);
router.put('/accept/:orderId', protect, authorizeRoles('delivery', 'admin'), acceptOrder);
router.put('/location', protect, authorizeRoles('delivery', 'admin'), updateLocation);

module.exports = router;
