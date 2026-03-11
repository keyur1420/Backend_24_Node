const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  address: { type: String, required: true },
  email: { type: String, required: true, unique: false },
  phone: { type: String },
  password: { type: String, required: true },
});
module.exports = mongoose.model("User", UserSchema);
