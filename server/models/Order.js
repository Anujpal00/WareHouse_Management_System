const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  price: {
    type: Number,
    required: true,
  }
});

const orderSchema = new mongoose.Schema({
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Seller',
    required: true,
  },
  warehouseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Warehouse',
    required: true,
  },
  marketplace: {
    type: String,
    enum: ['Amazon', 'Flipkart', 'Shopify', 'WooCommerce', 'Direct'],
    required: true,
  },
  marketplaceOrderId: {
    type: String,
    required: true,
    unique: true,
  },
  customerDetails: {
    name: String,
    phone: String,
    email: String,
    address: {
      line1: String,
      line2: String,
      city: String,
      state: String,
      zipCode: String,
      country: String,
    }
  },
  items: [orderItemSchema],
  totalAmount: {
    type: Number,
    required: true,
  },
  paymentType: {
    type: String,
    enum: ['COD', 'Prepaid'],
    required: true,
  },
  status: {
    type: String,
    enum: ['Received', 'Picking', 'Packed', 'ReadyForDispatch', 'Dispatched', 'Delivered', 'Cancelled', 'Returned'],
    default: 'Received',
  },
  pickedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  packedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
