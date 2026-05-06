const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { getMyWallet, topUpWallet, getTransactions } = require('../controllers/walletController');

// @route   GET /api/wallets/me
router.get('/me', authMiddleware, getMyWallet);

// @route   POST /api/wallets/topup
router.post('/topup', authMiddleware, topUpWallet);

// @route   GET /api/wallets/transactions
router.get('/transactions', authMiddleware, getTransactions);

module.exports = router;
