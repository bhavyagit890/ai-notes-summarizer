const { generateMCQ } = require("../services/mcqService");

const generateMCQController = async (req, res) => {
  console.log("POST /mcq hit");

  const notes = req.body.notes;

  if (!notes || notes.trim() === "") {
    return res.json({
      mcq: "Please enter notes first.",
    });
  }

  const mcq = await generateMCQ(notes);

  res.json({
    mcq,
  });
};

module.exports = {
  generateMCQController,
};