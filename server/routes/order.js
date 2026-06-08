const express = require('express');
const router = express.Router();
const { createOrder, getOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect, authorize } = require('../middlewares/auth');

router.route('/')
  .post(protect, authorize('SuperAdmin', 'Manager', 'Seller'), createOrder)
  .get(protect, getOrders);

router.route('/:id/status')
  .put(protect, authorize('SuperAdmin', 'Manager', 'InventoryStaff', 'PackingStaff'), updateOrderStatus);

module.exports = router;
