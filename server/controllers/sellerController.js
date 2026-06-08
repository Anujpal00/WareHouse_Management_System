const Seller = require('../models/Seller');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// @route   POST /api/sellers
// @desc    Onboard a new seller
// @access  Private/Admin
exports.createSeller = async (req, res) => {
  try {
    const { name, email, password, businessName, gstNumber, contactInfo, billingDetails } = req.body;

    // Check if user exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Create user account for seller
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      name,
      email,
      password: hashedPassword,
      role: 'Seller',
    });

    await user.save();

    // Create seller profile
    const seller = new Seller({
      userId: user._id,
      businessName,
      gstNumber,
      contactInfo,
      billingDetails,
      status: 'Active'
    });

    await seller.save();

    res.status(201).json({ message: 'Seller onboarded successfully', seller });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
       return res.status(400).json({ message: 'Duplicate field value entered' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @route   GET /api/sellers
// @desc    Get all sellers
// @access  Private/Manager/Admin
exports.getSellers = async (req, res) => {
  try {
    const sellers = await Seller.find().populate('userId', 'name email status');
    res.json(sellers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
