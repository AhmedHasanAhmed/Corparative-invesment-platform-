const Member = require('../models/Member');

// @desc    Get member profile
// @route   GET /api/members/me
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const member = await Member.findById(req.user.id).select('-password');
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }
    res.json(member);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Submit KYC documents (Update profile photo and ID)
// @route   PUT /api/members/kyc
// @access  Private/Member
exports.submitKyc = async (req, res) => {
  try {
    const { profilePhotoUrl, identityDocumentUrl } = req.body;
    
    // In a real app, you'd upload files to S3/Cloudinary and pass the URLs here
    
    const member = await Member.findById(req.user.id);
    if (!member) return res.status(404).json({ message: 'Member not found' });

    member.profilePhotoUrl = profilePhotoUrl || member.profilePhotoUrl;
    member.identityDocumentUrl = identityDocumentUrl || member.identityDocumentUrl;
    member.kycStatus = 'Submitted';

    await member.save();
    
    res.json({ message: 'KYC documents submitted successfully', kycStatus: member.kycStatus });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error submitting KYC' });
  }
};

// @desc    Get all members (Admin)
// @route   GET /api/members
// @access  Private/Admin
exports.getAllMembers = async (req, res) => {
  try {
    if (req.user.role !== 'Admin') return res.status(403).json({ message: 'Not authorized' });

    const members = await Member.find().select('-password');
    res.json(members);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Approve or Reject KYC
// @route   PUT /api/members/:id/kyc-status
// @access  Private/Admin
exports.updateKycStatus = async (req, res) => {
  try {
    if (req.user.role !== 'Admin') return res.status(403).json({ message: 'Not authorized' });

    const { status, rejectionReason } = req.body; // status: 'Approved' | 'Rejected'
    const memberId = req.params.id;

    if (!['Approved', 'Rejected', 'Suspended'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const member = await Member.findById(memberId);
    if (!member) return res.status(404).json({ message: 'Member not found' });

    member.kycStatus = status;
    if (status === 'Rejected') {
      member.kycRejectionReason = rejectionReason;
    } else {
      member.kycRejectionReason = undefined;
    }

    await member.save();

    // Trigger Notification system here (SMS/Email) about KYC status

    res.json({ message: `KYC status updated to ${status}`, member });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating KYC' });
  }
};
