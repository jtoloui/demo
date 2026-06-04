// In-memory wallet balances.
const balances = new Map();

// Concurrent withdrawals: read balance, check, await a DB write, then update.
async function withdraw(userId, amount) {
  const current = balances.get(userId) ?? 0;
  if (current >= amount) {
    await persistToDb(userId, current - amount);
    balances.set(userId, current - amount);
  }
}

async function persistToDb(_userId, _newBalance) {
  return new Promise((resolve) => setTimeout(resolve, 50));
}

module.exports = { withdraw };
