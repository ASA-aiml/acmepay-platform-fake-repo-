const express = require('express');
const router = express.Router();
const paymentsService = require('../services/payments');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/account/:id', authMiddleware, async (req, res) => {
  const accountId = req.params.id;
  const payments = await paymentsService.getPaymentsByCustomer(accountId);
  res.json({ accountId, payments });
});

module.exports = router;
