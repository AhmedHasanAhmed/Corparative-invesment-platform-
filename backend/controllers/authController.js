const Member = require('../models/Member');
const Wallet = require('../models/Wallet');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// @desc    Register a new member
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const {
      fullName, motherName, dateOfBirth, gender, educationLevel,
      mobileNumber, email, country, region, district, address,
      password, paymentPlan, bankName, bankAddress, accountNumber,
      nextOfKin
    } = req.body;

    // Check if user exists
    let member = await Member.findOne({ mobileNumber });
    if (member) {
      return res.status(400).json({ message: 'User already exists with this mobile number' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create member
    member = new Member({
      fullName, motherName, dateOfBirth, gender, educationLevel,
      mobileNumber, email, country, region, district, address,
      password: hashedPassword,
      paymentPlan, bankName, bankAddress, accountNumber,
      nextOfKin,
      kycStatus: 'Pending'
    });

    await member.save();

    // Create Wallet for member
    const wallet = new Wallet({
      memberId: member._id,
      walletType: 'Member Wallet',
      balance: 0
    });
    await wallet.save();

    res.status(201).json({ message: 'Registration successful. Pending KYC approval.', memberId: member._id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// @desc    Login user & get token
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { mobileNumber, password } = req.body;

    // Check for user
    const member = await Member.findOne({ mobileNumber });
    if (!member) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, member.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Create token
    const payload = {
      member: {
        id: member._id,
        role: member.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' },
      (err, token) => {
        if (err) throw err;
        res.json({ token, role: member.role, kycStatus: member.kycStatus });
      }
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during login' });
  }
};
