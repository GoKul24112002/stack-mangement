const Stock = require("../model/stock");

module.exports = {
  getStock: async (req, res) => {
    try {
      const stock = await Stock.find();
      res.json(stock);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
};
