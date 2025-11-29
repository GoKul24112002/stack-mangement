const express = require("express");
const inwardController = require("../controller/inwardController");
const router = express.Router();

router.post("/", inwardController.createInward);
router.get("/", inwardController.getInward);

module.exports = router;
