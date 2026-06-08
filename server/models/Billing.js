const mongoose = require('mongoose');

const billingSchema = new mongoose.Schema({
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Seller',
    required: true,
  },
  month: { type: String, required: true },  // e.g. "2026-05"
  invoiceNumber: { type: String, required: true, unique: true },
  storageCharges:   { type: Number, default: 0 },
  packagingCharges: { type: Number, default: 0 },
  handlingFees:     { type: Number, default: 0 },
  totalUnits:       { type: Number, default: 0 },
  totalOrders:      { type: Number, default: 0 },
  subtotal:         { type: Number, default: 0 },
  gstRate:          { type: Number, default: 18 },   // percent
  gstAmount:        { type: Number, default: 0 },
  totalAmount:      { type: Number, default: 0 },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Overdue'],
    default: 'Pending',
  },
  dueDate: { type: Date },
  paidAt:  { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Billing', billingSchema);
