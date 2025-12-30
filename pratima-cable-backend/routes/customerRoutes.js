// routes/customerRoutes.js
const express = require('express');
const router = express.Router();
const {
  getAllCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  getPendingCustomers,
  updatePendingAmount
} = require('../controllers/customerController');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

// Special routes (must come before /:id routes)
router.get('/pending/list', getPendingCustomers);
router.put('/:id/pending', updatePendingAmount);

// Standard CRUD routes
router.route('/')
  .get(getAllCustomers)
  .post(createCustomer);

router.route('/:id')
  .get(getCustomer)
  .put(updateCustomer)
  .delete(deleteCustomer);

module.exports = router;