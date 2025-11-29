const express = require("express");
const dispatchController = require("../controller/dispatchController");
const router = express.Router();

router.post("/", dispatchController.createDispatch);
router.get("/", dispatchController.getDispatch);

module.exports = router;
