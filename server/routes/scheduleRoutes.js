
const express = require("express");
const { create, list } = require("../controllers/scheduleController");
const router = express.Router();
router.get("/", list);
router.post("/", create);
module.exports = router;
