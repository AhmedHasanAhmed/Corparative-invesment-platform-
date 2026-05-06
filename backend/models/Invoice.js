const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  memberId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Member',
    required: true 
  },
  referenceType: {
    type: String,
    enum: ['Subscription', 'ProjectInvestment', 'WalletTopUp'],
    required: true
  },
  referenceId: { 
    type: mongoose.Schema.Types.ObjectId 
  },
  amount: { 
    type: Number, 
    required: true 
  },
  dueDate: { type: Date },
  status: { 
    type: String, 
    enum: ['Pending', 'Paid', 'Failed', 'Cancelled'], 
    default: 'Pending' 
  },
  paymentMethod: { type: String } // e.g., 'EVC Plus', 'E-Dahab', 'Bank Transfer'
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);
