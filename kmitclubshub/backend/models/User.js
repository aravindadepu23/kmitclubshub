const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true, enum: ["student", "clubhead", "admin"] },
  myclubs: [{ type: String }] // Array of club names
});

module.exports = mongoose.model("User", UserSchema);