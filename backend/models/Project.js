const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String },
  targetAmount: { type: Number, required: true },
  minimumInvestment: { type: Number, required: true },
  maximumInvestment: { type: Number },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  expectedROI: { type: Number }, // Percentage
  riskLevel: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  status: { 
    type: String, 
    enum: ['Draft', 'Open', 'Closed for Funding', 'Active', 'Completed', 'Archived'], 
    default: 'Draft' 
  },
  plannedBudget: { type: Number }, // Might be same as targetAmount or different
  // For tracking actuals
  totalInvested: { type: Number, default: 0 },
  totalExpenses: { type: Number, default: 0 },
  netProfit: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
