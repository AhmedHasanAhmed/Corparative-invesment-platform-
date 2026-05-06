const mongoose = require('mongoose');

const projectInvestmentSchema = new mongoose.Schema({
  projectId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Project',
    required: true 
  },
  memberId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Member',
    required: true 
  },
  amount: { 
    type: Number, 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['Pending', 'Completed', 'Refunded'], 
    default: 'Completed' 
  }
}, { timestamps: true });

module.exports = mongoose.model('ProjectInvestment', projectInvestmentSchema);
