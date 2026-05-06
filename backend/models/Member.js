const mongoose = require('mongoose');

const nextOfKinSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  mobile: { type: String, required: true }
});

const memberSchema = new mongoose.Schema({
  // Personal Info
  fullName: { type: String, required: true },
  motherName: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  educationLevel: { type: String },

  // Contact Info
  mobileNumber: { type: String, required: true, unique: true }, // PRIMARY LOGIN
  email: { type: String },
  country: { type: String, required: true },
  region: { type: String, required: true },
  district: { type: String, required: true },
  address: { type: String, required: true },

  // Security
  password: { type: String, required: true },
  role: { type: String, enum: ['Member', 'Admin'], default: 'Member' },
  isOtpVerified: { type: Boolean, default: false },
  otpCode: { type: String },
  otpExpiresAt: { type: Date },

  // Financial Info
  paymentPlan: { type: String, enum: ['Monthly', 'Bi-Monthly', 'Quarterly', 'Semi-Annual', 'Yearly'] },
  bankName: { type: String },
  bankAddress: { type: String },
  accountNumber: { type: String },

  // Next of Kin
  nextOfKin: [nextOfKinSchema], // Expect exactly 2 in logic

  // Uploads
  profilePhotoUrl: { type: String },
  identityDocumentUrl: { type: String },

  // KYC Status
  kycStatus: { 
    type: String, 
    enum: ['Pending', 'Submitted', 'Under Review', 'Approved', 'Rejected', 'Suspended', 'Defaulted'], 
    default: 'Pending' 
  },
  kycRejectionReason: { type: String },

}, { timestamps: true });

module.exports = mongoose.model('Member', memberSchema);
