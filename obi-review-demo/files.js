const fs = require("fs");
const path = require("path");

// Serve an uploaded file by name.
function readUpload(name) {
  return fs.readFileSync(path.join("/uploads", name), "utf8");
}

module.exports = { readUpload };
