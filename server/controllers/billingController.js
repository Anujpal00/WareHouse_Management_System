const Billing = require('../models/Billing');
const Seller  = require('../models/Seller');
const Order   = require('../models/Order');
const Inventory = require('../models/Inventory');

// helper
const pad = (n) => String(n).padStart(4, '0');

// @route   POST /api/billing/generate
// @desc    Generate a billing invoice for a seller for a given month
// @access  Private/Admin/Manager
exports.generateInvoice = async (req, res) => {
  try {
    const { sellerId, month, storageRate = 5, packagingRate = 10, handlingRate = 2 } = req.body;
    // month format: "2026-05"

    const seller = await Seller.findById(sellerId);
    if (!seller) return res.status(404).json({ message: 'Seller not found' });

    // Count this seller's orders in the month
    const [startStr, endStr] = [month + '-01', month + '-31'];
    const start = new Date(startStr);
    const end   = new Date(endStr);

    const orders = await Order.find({
      sellerId,
      createdAt: { $gte: start, $lte: end },
    });

    const totalOrders = orders.length;

    // Count inventory units for this seller's products
    const Product = require('../models/Product');
    const products = await Product.find({ sellerId });
    const productIds = products.map(p => p._id);
    const invAgg = await Inventory.aggregate([
      { $match: { productId: { $in: productIds } } },
      { $group: { _id: null, total: { $sum: '$quantity' } } }
    ]);
    const totalUnits = invAgg[0]?.total || 0;

    const storageCharges   = +(totalUnits   * storageRate).toFixed(2);
    const packagingCharges = +(totalOrders  * packagingRate).toFixed(2);
    const handlingFees     = +(totalOrders  * handlingRate).toFixed(2);
    const subtotal         = +(storageCharges + packagingCharges + handlingFees).toFixed(2);
    const gstRate          = 18;
    const gstAmount        = +((subtotal * gstRate) / 100).toFixed(2);
    const totalAmount      = +(subtotal + gstAmount).toFixed(2);

    // Unique invoice number
    const count = await Billing.countDocuments();
    const invoiceNumber = `INV-${month.replace('-', '')}-${pad(count + 1)}`;

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 30);

    const billing = await Billing.create({
      sellerId, month, invoiceNumber,
      storageCharges, packagingCharges, handlingFees,
      totalUnits, totalOrders,
      subtotal, gstRate, gstAmount, totalAmount,
      dueDate,
    });

    res.status(201).json({ message: 'Invoice generated', billing });
  } catch (err) {
    console.error(err);
    if (err.code === 11000) return res.status(400).json({ message: 'Invoice already exists for this period' });
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/billing
// @access  Private
exports.getBillings = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'Seller') {
      const sellerProfile = await Seller.findOne({ userId: req.user.id });
      if (sellerProfile) query.sellerId = sellerProfile._id;
    }
    const billings = await Billing.find(query)
      .populate('sellerId', 'businessName')
      .sort({ createdAt: -1 });
    res.json(billings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   PUT /api/billing/:id/pay
// @access  Private/Admin/Manager
exports.markAsPaid = async (req, res) => {
  try {
    const billing = await Billing.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: 'Paid', paidAt: new Date() },
      { new: true }
    ).populate('sellerId', 'businessName');
    if (!billing) return res.status(404).json({ message: 'Invoice not found' });
    res.json({ message: 'Marked as paid', billing });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/billing/summary
// @access  Private/Admin
exports.getBillingSummary = async (req, res) => {
  try {
    const [totalRevenue, pending, paid, overdue] = await Promise.all([
      Billing.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
      Billing.countDocuments({ paymentStatus: 'Pending' }),
      Billing.countDocuments({ paymentStatus: 'Paid' }),
      Billing.countDocuments({ paymentStatus: 'Overdue' }),
    ]);
    res.json({
      totalRevenue: totalRevenue[0]?.total || 0,
      pending, paid, overdue,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
