
const express = require("express");
const { addXp, leaderboard } = require("../controllers/gamifyController");
const router = express.Router();
router.post("/add-xp", addXp);
router.get("/leaderboard", leaderboard);
module.exports = router;
