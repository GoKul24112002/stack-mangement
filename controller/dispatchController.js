    const Dispatch = require("../model/dispatch");
const Stock = require("../model/stock");

module.exports = {
  createDispatch: async (req, res) => {
    try {
      const dispatch = new Dispatch(req.body);
      await dispatch.save();

      // update stock
      let stock = await Stock.findOne({ itemName: req.body.itemName });

      if (!stock) {
        return res.status(400).json({ message: "Not enough stock!" });
      }

      if (stock.quantity < req.body.quantity) {
        return res.status(400).json({ message: "Stock insufficient!" });
      }

      stock.quantity -= req.body.quantity;
      await stock.save();

      res.status(201).json({ success: true, message: "Dispatch added", data: dispatch });

    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  },

  getDispatch: async (req, res) => {
    try {
      const data = await Dispatch.find();
      res.json(data);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
};
