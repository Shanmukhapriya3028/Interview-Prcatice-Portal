
const express = require("express");
const { userTrends } = require("../controllers/analyticsController");
const router = express.Router();
router.get("/user/:userId", userTrends);
module.exports = router;
