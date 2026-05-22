const express = require('express');
const router = express.Router();
const {
  getWorkers,
  getWorkerById,
  createServiceBooking,
  getUserBookings,
  getWorkerJobs,
  updateBookingStatus,
  addServiceReview
} = require('../controllers/serviceController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// Worker Public Routes
router.get('/workers', getWorkers);
router.get('/workers/:id', getWorkerById);

// Booking Routes
router.post('/bookings/service', protect, authorizeRoles('user', 'admin'), createServiceBooking);
router.get('/bookings/service/my', protect, authorizeRoles('user', 'admin'), getUserBookings);
router.get('/bookings/service/worker-jobs', protect, authorizeRoles('worker', 'admin'), getWorkerJobs);
router.put('/bookings/service/:id/status', protect, authorizeRoles('worker', 'admin'), updateBookingStatus);
router.post('/bookings/service/:id/review', protect, authorizeRoles('user', 'admin'), addServiceReview);

module.exports = router;
