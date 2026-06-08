const express = require('express');
const router = express.Router();
const {
  generateInvoice,
  getBillings,
  getBillingSummary,
  markAsPaid,
} = require('../controllers/billingController');
const { protect, authorize } = require('../middlewares/auth');

router.get('/', protect, getBillings);
router.get('/summary', protect, authorize('SuperAdmin', 'Manager'), getBillingSummary);
router.post('/generate', protect, authorize('SuperAdmin', 'Manager'), generateInvoice);
router.put('/:id/pay', protect, authorize('SuperAdmin', 'Manager'), markAsPaid);

module.exports = router;
