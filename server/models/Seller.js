const mongoose = require('mongoose');

const sellerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  businessName: {
    type: String,
    required: true,
    trim: true,
  },
  gstNumber: {
    type: String,
    required: true,
    unique: true,
  },
  contactInfo: {
    phone: String,
    address: String,
    city: String,
    state: String,
    zipCode: String,
  },
  billingDetails: {
    bankName: String,
    accountNumber: String,
    ifscCode: String,
  },
  status: {
    type: String,
    enum: ['Pending', 'Active', 'Suspended'],
    default: 'Pending',
  }
}, { timestamps: true });

module.exports = mongoose.model('Seller', sellerSchema);
