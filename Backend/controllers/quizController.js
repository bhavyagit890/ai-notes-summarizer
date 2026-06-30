const { generateQuiz } = require("../services/quizService");

const generateQuizQuestions = async (req, res) => {
  const notes = req.body.notes;

  if (!notes || notes.trim() === "") {
    return res.json({
      quiz: "Please enter some notes first.",
    });
  }

  const quiz = await generateQuiz(notes);

  res.json({
    quiz,
  });
};

module.exports = {
  generateQuizQuestions,
};