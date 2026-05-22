const express = require('express');
const router = express.Router();
const {
  getStats,
  getWorkersAdmin,
  getRestaurantsAdmin,
  verifyWorker,
  approveRestaurant,
  createCoupon
} = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect, authorizeRoles('admin')); // Apply to all admin routes

router.get('/stats', getStats);
router.get('/workers', getWorkersAdmin);
router.get('/restaurants', getRestaurantsAdmin);
router.put('/workers/:id/verify', verifyWorker);
router.put('/restaurants/:id/approve', approveRestaurant);
router.post('/coupons', createCoupon);

module.exports = router;
