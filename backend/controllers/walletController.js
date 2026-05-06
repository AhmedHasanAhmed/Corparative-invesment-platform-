const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');

// @desc    Get member wallet balance
// @route   GET /api/wallets/me
// @access  Private/Member
exports.getMyWallet = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({ memberId: req.user.id, walletType: 'Member Wallet' });
    if (!wallet) return res.status(404).json({ message: 'Wallet not found' });
    
    res.json(wallet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching wallet' });
  }
};

// @desc    Top up wallet (Simulated)
// @route   POST /api/wallets/topup
// @access  Private/Member
exports.topUpWallet = async (req, res) => {
  try {
    const { amount, paymentMethod } = req.body; // e.g., paymentMethod: 'EVC Plus'
    const memberId = req.user.id;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid top-up amount' });
    }

    const wallet = await Wallet.findOne({ memberId, walletType: 'Member Wallet' });
    if (!wallet) return res.status(404).json({ message: 'Wallet not found' });

    // In a real scenario, this happens in the callback URL after Hormuud API responds.
    // For now, we simulate immediate success.
    
    // Check if Revenue/System Wallet exists to act as the source (or we create a virtual gateway wallet)
    // Actually, Top-up comes from external. We can just create a virtual transaction where debit is null or a system wallet.
    // Let's ensure a 'System External Wallet' or just record it as coming from Gateway.
    // To maintain double entry, let's say 'External Payment Gateway' credits Member Wallet.
    
    // For simplicity of DB, we will just add to balance and record transaction with debitAccount = MemberWallet (Wait, topup: Debit Gateway, Credit Member. But Gateway isn't in our DB. Let's create a generic system wallet).
    
    let systemWallet = await Wallet.findOne({ walletType: 'Revenue Wallet' });
    if (!systemWallet) {
        systemWallet = new Wallet({ walletType: 'Revenue Wallet', balance: 0 });
        await systemWallet.save();
    }

    wallet.balance += amount;
    await wallet.save();

    const transaction = new Transaction({
      referenceType: 'Top-Up',
      debitAccount: systemWallet._id, // Represents external source for now
      creditAccount: wallet._id,
      amount,
      createdBy: memberId,
      description: `Wallet top-up via ${paymentMethod || 'External Gateway'}`
    });
    await transaction.save();

    res.status(200).json({ message: 'Top-up successful', balance: wallet.balance, transaction });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during top-up' });
  }
};

// @desc    Get transaction history
// @route   GET /api/wallets/transactions
// @access  Private/Member
exports.getTransactions = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({ memberId: req.user.id, walletType: 'Member Wallet' });
    if (!wallet) return res.status(404).json({ message: 'Wallet not found' });

    const transactions = await Transaction.find({
      $or: [{ creditAccount: wallet._id }, { debitAccount: wallet._id }]
    }).sort({ createdAt: -1 });

    res.json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching transactions' });
  }
};
