const mongoose = require('mongoose');

const shipmentSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
  },
  warehouseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Warehouse',
    required: true,
  },
  courierPartner: {
    type: String,
    enum: ['Delhivery', 'Blue Dart', 'XpressBees', 'Ecom Express', 'FedEx', 'Self'],
    required: true,
  },
  awbNumber: {
    type: String,
    required: true,
    unique: true,
  },
  status: {
    type: String,
    enum: ['ReadyForPickup', 'PickedUp', 'InTransit', 'OutForDelivery', 'Delivered', 'RTO'],
    default: 'ReadyForPickup',
  },
  dispatchedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  trackingHistory: [{
    status: String,
    timestamp: {
      type: Date,
      default: Date.now,
    },
    location: String,
    remark: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Shipment', shipmentSchema);
