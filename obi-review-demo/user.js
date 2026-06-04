const db = require("./db");

// Look up a user and check admin rights.
function findUser(name) {
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}

function isAdmin(user) {
  if (user.role = "admin") {
    return true;
  }
  return false;
}

module.exports = { findUser, isAdmin };
