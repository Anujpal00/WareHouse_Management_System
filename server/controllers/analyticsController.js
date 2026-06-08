const Order     = require('../models/Order');
const Inventory  = require('../models/Inventory');
const Seller     = require('../models/Seller');
const Shipment   = require('../models/Shipment');

// @route   GET /api/analytics/dashboard
// @access  Private
exports.getDashboardStats = async (req, res) => {
  try {
    const [
      totalOrders,
      totalInventoryItems,
      totalSellers,
      pendingOrders,
      dispatchedOrders,
      deliveredOrders,
      recentOrders,
      lowStockItems,
    ] = await Promise.all([
      Order.countDocuments(),
      Inventory.aggregate([{ $group: { _id: null, total: { $sum: '$quantity' } } }]),
      Seller.countDocuments(),
      Order.countDocuments({ status: { $in: ['Received', 'Picking', 'Packed', 'ReadyForDispatch'] } }),
      Order.countDocuments({ status: 'Dispatched' }),
      Order.countDocuments({ status: 'Delivered' }),
      Order.find().sort({ createdAt: -1 }).limit(5)
        .populate('sellerId', 'businessName'),
      Inventory.find({ quantity: { $lte: 10, $gt: 0 } }).countDocuments(),
    ]);

    // Weekly order trend (last 7 days)
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayStart = new Date(d.setHours(0, 0, 0, 0));
      const dayEnd   = new Date(d.setHours(23, 59, 59, 999));
      const count    = await Order.countDocuments({ createdAt: { $gte: dayStart, $lte: dayEnd } });
      last7.push({
        day: dayStart.toLocaleDateString('en', { weekday: 'short' }),
        orders: count,
      });
    }

    res.json({
      totalOrders,
      totalInventory: totalInventoryItems[0]?.total || 0,
      totalSellers,
      pendingOrders,
      dispatchedOrders,
      deliveredOrders,
      lowStockItems,
      recentOrders,
      weeklyTrend: last7,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
