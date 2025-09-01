
const express = require("express");
const { list, create, comment } = require("../controllers/forumController");
const router = express.Router();
router.get("/", list);
router.post("/", create);
router.post("/:id/comment", comment);
module.exports = router;
