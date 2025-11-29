const Inward = require("../model/inward");
const Stock = require("../model/stock");

module.exports = {
  createInward: async (req, res) => {
    try {
      const inward = new Inward(req.body);
      await inward.save();

      // update stock
      let stock = await Stock.findOne({ itemName: req.body.itemName });

      if (!stock) {
        stock = new Stock({
          itemName: req.body.itemName,
          quantity: req.body.quantity
        });
      } else {
        stock.quantity += req.body.quantity;
      }

      await stock.save();

      res.status(201).json({ success: true, message: "Inward added", data: inward });

    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  },

  getInward: async (req, res) => {
    try {
      const data = await Inward.find();
      res.json(data);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
};
