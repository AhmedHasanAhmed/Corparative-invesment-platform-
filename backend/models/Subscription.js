const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  memberId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Member',
    required: true 
  },
  planName: { 
    type: String, 
    enum: ['Monthly', 'Bi-Monthly', 'Quarterly', 'Semi-Annual', 'Yearly'],
    required: true 
  },
  amount: { 
    type: Number, 
    required: true 
  },
  startDate: { type: Date, required: true },
  nextDueDate: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['Active', 'Overdue', 'Suspended', 'Cancelled'], 
    default: 'Active' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Subscription', subscriptionSchema);
