const express = require("express");

const router = express.Router();

const {
  generateQuizQuestions,
} = require("../controllers/quizController");

router.post("/", generateQuizQuestions);

module.exports = router;