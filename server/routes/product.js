const express = require('express');
const router = express.Router();
const { createProduct, getProducts } = require('../controllers/productController');
const { protect, authorize } = require('../middlewares/auth');

router.route('/')
  .post(protect, authorize('SuperAdmin', 'Manager', 'Seller', 'InventoryStaff'), createProduct)
  .get(protect, getProducts);

module.exports = router;
