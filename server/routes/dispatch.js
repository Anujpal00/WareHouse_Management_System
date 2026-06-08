const express = require('express');
const router = express.Router();
const { createShipment, getShipments, updateShipmentStatus } = require('../controllers/dispatchController');
const { protect, authorize } = require('../middlewares/auth');

router.route('/')
  .post(protect, authorize('SuperAdmin', 'Manager', 'DispatchStaff'), createShipment)
  .get(protect, getShipments);

router.route('/:id/status')
  .put(protect, authorize('SuperAdmin', 'Manager', 'DispatchStaff'), updateShipmentStatus);

module.exports = router;
