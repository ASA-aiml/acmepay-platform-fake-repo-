function calculateInvoice(usage) {
  let total = 0;
  usage.forEach(item => {
    total += item.units * item.rate;
  });
  return total;
}

module.exports = {
  calculateInvoice
};
