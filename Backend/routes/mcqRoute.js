const express = require("express");

const router = express.Router();

const {
  generateMCQController,
} = require("../controllers/mcqController");

router.post("/", generateMCQController);

module.exports = router;