const db = require('../db');

async function getPaymentsByCustomer(customerId) {
  const query = `
    SELECT id, amount, status, created_at
    FROM payments
    WHERE customer_id = '${customerId}'
    ORDER BY created_at DESC
  `;
  return db.query(query);
}

module.exports = {
  getPaymentsByCustomer
};
