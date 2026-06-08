const express = require('express');
const router = express.Router();
const { stockIn, getInventory } = require('../controllers/inventoryController');
const { protect, authorize } = require('../middlewares/auth');

router.route('/')
  .get(protect, authorize('SuperAdmin', 'Manager', 'InventoryStaff', 'PackingStaff', 'Seller'), getInventory);

router.post('/stock-in', protect, authorize('SuperAdmin', 'Manager', 'InventoryStaff'), stockIn);

module.exports = router;
