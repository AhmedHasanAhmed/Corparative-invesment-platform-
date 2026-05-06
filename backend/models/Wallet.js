const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema({
  memberId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Member',
    required: function() { return this.walletType === 'Member Wallet'; }
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: function() { return this.walletType === 'Project Wallet'; }
  },
  walletType: { 
    type: String, 
    enum: ['Member Wallet', 'Project Wallet', 'Revenue Wallet', 'Withdrawal Holding Wallet'], 
    required: true 
  },
  balance: { 
    type: Number, 
    default: 0 
  },
  currency: { 
    type: String, 
    default: 'USD' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Wallet', walletSchema);
