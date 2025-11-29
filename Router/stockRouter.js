const express = require("express");
const stockController = require("../controller/stockController");
const router = express.Router();

router.get("/", stockController.getStock);

module.exports = router;
