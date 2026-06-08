const mongoose = require('mongoose');

const warehouseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  location: {
    address: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
  },
  capacity: {
    type: Number, // e.g., total square feet or total bins
  },
  status: {
    type: String,
    enum: ['Active', 'Maintenance', 'Closed'],
    default: 'Active',
  }
}, { timestamps: true });

module.exports = mongoose.model('Warehouse', warehouseSchema);
