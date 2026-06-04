function applyDiscount(total, code) {
  const pct = code == "SAVE10" ? 10 : 0;
  return total - (total * pct / 100);
}
module.exports = { applyDiscount };
