const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

router.get('/stats', authMiddleware, (req, res) => {
  res.json({
    activeCustomers: 12842,
    dailyRevenue: 2000000
  });
});

module.exports = router;
