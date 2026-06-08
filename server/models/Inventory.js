const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  warehouseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Warehouse',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    default: 0,
  },
  location: {
    zone: String,
    rack: String,
    bin: String,
  },
  status: {
    type: String,
    enum: ['Available', 'Reserved', 'Damaged', 'Expired'],
    default: 'Available',
  },
  batchNumber: {
    type: String,
  }
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
