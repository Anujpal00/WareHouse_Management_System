const Order = require('../models/Order');
const Inventory = require('../models/Inventory');

// @route   POST /api/orders
// @desc    Create a new order (simulate marketplace ingestion)
// @access  Private/Admin/Manager/Seller
exports.createOrder = async (req, res) => {
  try {
    const { sellerId, warehouseId, marketplace, marketplaceOrderId, customerDetails, items, totalAmount, paymentType } = req.body;

    // In a real system, you'd verify inventory availability here
    // For this implementation, we simply create the order
    
    const order = new Order({
      sellerId,
      warehouseId,
      marketplace,
      marketplaceOrderId,
      customerDetails,
      items,
      totalAmount,
      paymentType,
      status: 'Received'
    });

    await order.save();

    // Emit real-time event to all connected clients
    const io = req.app.get('io');
    if (io) {
      io.emit('new_order', order);
    }

    res.status(201).json({ message: 'Order created successfully', order });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Order with this Marketplace ID already exists' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/orders
// @desc    Get all orders
// @access  Private
exports.getOrders = async (req, res) => {
  try {
    let query = {};
    
    // If the user is a Seller, only return their orders
    if (req.user.role === 'Seller') {
      const Seller = require('../models/Seller');
      const sellerProfile = await Seller.findOne({ userId: req.user.id });
      if (sellerProfile) {
        query.sellerId = sellerProfile._id;
      }
    }

    const orders = await Order.find(query)
      .populate('sellerId', 'businessName')
      .populate('items.productId', 'name sku price')
      .sort({ createdAt: -1 });
      
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   PUT /api/orders/:id/status
// @desc    Update order status (Picking, Packing, etc.)
// @access  Private/Staff
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const orderId = req.params.id;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;

    // Track who performed the action
    if (status === 'Picking') {
      order.pickedBy = req.user.id;
    } else if (status === 'Packed' || status === 'ReadyForDispatch') {
      order.packedBy = req.user.id;
    }

    // Note: Inventory should be formally deducted here (Stock Out) when status changes to Packed or Dispatched.
    // For simplicity in this phase, we update the order status.

    await order.save();
    res.json({ message: `Order status updated to ${status}`, order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
