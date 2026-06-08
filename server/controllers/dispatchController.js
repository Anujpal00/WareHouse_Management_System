const Shipment = require('../models/Shipment');
const Order = require('../models/Order');

// @route   POST /api/dispatch
// @desc    Create a shipment (Dispatch order)
// @access  Private/DispatchStaff/Manager
exports.createShipment = async (req, res) => {
  try {
    const { orderId, warehouseId, courierPartner, awbNumber } = req.body;

    // Check if shipment already exists for this AWB
    let shipment = await Shipment.findOne({ awbNumber });
    if (shipment) {
      return res.status(400).json({ message: 'Shipment with this AWB already exists' });
    }

    shipment = new Shipment({
      orderId,
      warehouseId,
      courierPartner,
      awbNumber,
      dispatchedBy: req.user.id,
      trackingHistory: [{
        status: 'ReadyForPickup',
        remark: 'Shipment created and awaiting courier pickup'
      }]
    });

    await shipment.save();

    // Update order status
    await Order.findByIdAndUpdate(orderId, { status: 'Dispatched' });

    res.status(201).json({ message: 'Shipment created successfully', shipment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/dispatch
// @desc    Get all shipments
// @access  Private
exports.getShipments = async (req, res) => {
  try {
    const shipments = await Shipment.find()
      .populate({
        path: 'orderId',
        select: 'marketplaceOrderId marketplace customerDetails'
      })
      .sort({ createdAt: -1 });
      
    res.json(shipments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   PUT /api/dispatch/:id/status
// @desc    Update shipment status
// @access  Private/DispatchStaff/Manager
exports.updateShipmentStatus = async (req, res) => {
  try {
    const { status, remark, location } = req.body;
    
    const shipment = await Shipment.findById(req.params.id);
    if (!shipment) {
      return res.status(404).json({ message: 'Shipment not found' });
    }

    shipment.status = status;
    shipment.trackingHistory.push({
      status,
      location,
      remark
    });

    await shipment.save();

    // If delivered, update order as well
    if (status === 'Delivered') {
      await Order.findByIdAndUpdate(shipment.orderId, { status: 'Delivered' });
    }

    // Emit real-time event to all connected clients
    const io = req.app.get('io');
    if (io) {
      io.emit('shipment_update', shipment);
    }

    res.json({ message: `Shipment status updated to ${status}`, shipment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
