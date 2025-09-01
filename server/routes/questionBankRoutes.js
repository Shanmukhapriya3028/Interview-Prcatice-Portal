
const express = require("express");
const { list, upsert } = require("../controllers/questionBankController");
const router = express.Router();
router.get("/", list);
router.post("/", upsert);
module.exports = router;
