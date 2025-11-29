const mongoose = require('mongoose');

const inwardSchema = new mongoose.Schema({
  supplier: { type: String, required: true },
  invoiceNo: { type: String, required: true },
  itemName: { type: String, required: true },
  quantity: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Inward", inwardSchema);
