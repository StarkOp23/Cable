// routes/paymentRoutes.js
const express = require('express');
const router = express.Router();
const {
  getAllPayments,
  getPayment,
  createPayment,
  updatePayment,
  deletePayment,
  getMonthlyStats,
  getDashboardStats
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

// Statistics routes (must come before /:id routes)
router.get('/stats/monthly', getMonthlyStats);
router.get('/stats/dashboard', getDashboardStats);

// Standard CRUD routes
router.route('/')
  .get(getAllPayments)
  .post(createPayment);

router.route('/:id')
  .get(getPayment)
  .put(updatePayment)
  .delete(deletePayment);

module.exports = router;