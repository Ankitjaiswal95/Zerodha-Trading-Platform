const { model } = require("mongoose");
const crypto = require("crypto");
const { UserSchema } = require("../schemas/UserSchema");

// Secure password hashing utility
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return { salt, hash };
}

// Secure password verification utility
function verifyPassword(password, salt, hash) {
  const verifyHash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return hash === verifyHash;
}

const UserModel = new model("user", UserSchema);

module.exports = {
  UserModel,
  hashPassword,
  verifyPassword,
};
