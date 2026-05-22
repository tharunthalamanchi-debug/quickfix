const express = require('express');
const router = express.Router();
const {
  getRestaurants,
  getRestaurantById,
  getRestaurantMenu,
  placeFoodOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  addFoodReview
} = require('../controllers/foodController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// Public routes
router.get('/restaurants', getRestaurants);
router.get('/restaurants/:id', getRestaurantById);
router.get('/restaurants/:id/menu', getRestaurantMenu);

// Protected user routes
router.post('/orders/food', protect, authorizeRoles('user', 'admin'), placeFoodOrder);
router.get('/orders/food/my', protect, authorizeRoles('user', 'admin'), getUserOrders);
router.get('/orders/food/:id', protect, getOrderById);
router.post('/orders/food/:id/review', protect, authorizeRoles('user', 'admin'), addFoodReview);

// Status updates (restaurant admin or delivery boy)
router.put('/orders/food/:id/status', protect, authorizeRoles('admin', 'delivery'), updateOrderStatus);

module.exports = router;
