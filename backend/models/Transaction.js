const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  referenceType: { 
    type: String, 
    enum: ['Subscription', 'Investment', 'Withdrawal', 'Top-Up', 'Profit Distribution', 'System Adjustment'],
    required: true 
  },
  referenceId: { 
    type: mongoose.Schema.Types.ObjectId, // Can be Invoice ID, ProjectInvestment ID, etc.
  },
  debitAccount: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Wallet',
    required: true 
  },
  creditAccount: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Wallet',
    required: true 
  },
  amount: { 
    type: Number, 
    required: true 
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member' // Who initiated the transaction (Member or Admin)
  },
  description: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
