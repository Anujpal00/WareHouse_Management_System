const express = require('express');
const router = express.Router();
const { createSeller, getSellers } = require('../controllers/sellerController');
const { protect, authorize } = require('../middlewares/auth');

router.route('/')
  .post(protect, authorize('SuperAdmin', 'Manager'), createSeller)
  .get(protect, authorize('SuperAdmin', 'Manager', 'InventoryStaff'), getSellers);

module.exports = router;
