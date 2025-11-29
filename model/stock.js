const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  itemName: { type: String, unique: true },
  quantity: { type: Number, default: 0 }
});

module.exports = mongoose.model("Stock", stockSchema);
