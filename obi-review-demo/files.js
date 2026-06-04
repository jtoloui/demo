const fs = require("fs/promises");
const path = require("path");

const UPLOADS_DIR = path.resolve("/uploads");

// Serve an uploaded file by name (path-traversal safe, async).
async function readUpload(name) {
  if (typeof name !== "string" || name.length === 0 || /[/\\]/.test(name) || name.includes("..")) {
    throw new Error("invalid file name");
  }
  const resolved = path.resolve(UPLOADS_DIR, name);
  if (path.dirname(resolved) !== UPLOADS_DIR) {
    throw new Error("invalid file name");
  }
  try {
    return await fs.readFile(resolved, "utf8");
  } catch {
    throw new Error("file not found");
  }
}

module.exports = { readUpload };
