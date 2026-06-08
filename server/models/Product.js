const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Seller',
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  sku: {
    type: String,
    required: true,
    unique: true,
  },
  barcode: {
    type: String,
    unique: true,
    sparse: true,
  },
  category: {
    type: String,
  },
  description: {
    type: String,
  },
  dimensions: {
    weight: Number,
    length: Number,
    width: Number,
    height: Number,
  },
  price: {
    type: Number,
  },
  images: [{
    type: String, // URL of image
  }]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
