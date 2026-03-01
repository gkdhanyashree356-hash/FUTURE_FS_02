const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  address: String,
  country: String,
  state: String,
  status: {
    type: String,
    default: "new"
  }
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);