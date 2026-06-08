const Product = require('../models/Product');
const Inventory = require('../models/Inventory');

// @route   POST /api/products
// @desc    Create a new product
// @access  Private/Admin/Manager/Seller
exports.createProduct = async (req, res) => {
  try {
    const { sellerId, name, sku, barcode, category, description, price, minStockLevel } = req.body;

    const product = new Product({
      sellerId,
      name,
      sku,
      barcode,
      category,
      description,
      price,
      // Note: mapping minStockLevel might require modifying Product schema if it doesn't exist, 
      // but for now we'll accept it and let Mongoose drop it if strict is true, or we update the schema later.
    });

    await product.save();

    res.status(201).json({ message: 'Product created successfully', product });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Product with this SKU or Barcode already exists' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/products
// @desc    Get all products with stock information
// @access  Private
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('sellerId', 'businessName').lean();
    
    // Attempt to calculate stock from Inventory for each product
    const inventoryData = await Inventory.find();
    
    const productsWithStock = products.map(product => {
      const productInventory = inventoryData.filter(inv => inv.productId.toString() === product._id.toString());
      const totalStock = productInventory.reduce((sum, inv) => sum + (inv.quantity || 0), 0);
      
      return {
        ...product,
        stock: totalStock,
        minStockLevel: product.minStockLevel || 10 // Default if not in schema
      };
    });
    
    res.json(productsWithStock);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
