const mongoose = require('mongoose');

const dispatchSchema = new mongoose.Schema({
  customer: { type: String, required: true },
  orderNo: { type: String, required: true },
  itemName: { type: String, required: true },
  quantity: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Dispatch", dispatchSchema);
