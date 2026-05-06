const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { getProfile, submitKyc, getAllMembers, updateKycStatus } = require('../controllers/memberController');

// @route   GET /api/members/me
router.get('/me', authMiddleware, getProfile);

// @route   PUT /api/members/kyc
router.put('/kyc', authMiddleware, submitKyc);

// @route   GET /api/members
router.get('/', authMiddleware, getAllMembers);

// @route   PUT /api/members/:id/kyc-status
router.put('/:id/kyc-status', authMiddleware, updateKycStatus);

module.exports = router;
