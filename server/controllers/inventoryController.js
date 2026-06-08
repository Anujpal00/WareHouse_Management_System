const Inventory = require('../models/Inventory');
const Product = require('../models/Product');

// @route   POST /api/inventory/stock-in
// @desc    Add stock to inventory
// @access  Private/Staff/Manager/Admin
exports.stockIn = async (req, res) => {
  try {
    const { productId, warehouseId, quantity, location, batchNumber } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if inventory entry exists for this product in this location
    let inventory = await Inventory.findOne({ productId, warehouseId, 'location.rack': location.rack, 'location.bin': location.bin });

    if (inventory) {
      inventory.quantity += Number(quantity);
      await inventory.save();
    } else {
      inventory = new Inventory({
        productId,
        warehouseId,
        quantity,
        location,
        batchNumber
      });
      await inventory.save();
    }

    res.status(200).json({ message: 'Stock added successfully', inventory });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/inventory
// @desc    Get all inventory
// @access  Private
exports.getInventory = async (req, res) => {
  try {
    const inventory = await Inventory.find()
      .populate({
        path: 'productId',
        select: 'name sku category price images',
        populate: {
          path: 'sellerId',
          select: 'businessName'
        }
      })
      .populate('warehouseId', 'name');
    res.json(inventory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
