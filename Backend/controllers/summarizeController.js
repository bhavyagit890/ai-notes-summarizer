const {
  summarizeText
} = require("../services/summarizeService");

const summarizeNotes = async (req, res) => {

  console.log("POST /summarize hit");

  const notes = req.body.notes;

  if (!notes || notes.trim() === "") {
    return res.json({
      summary: "Please enter some notes first."
    });
  }

  const summary = await summarizeText(notes);
  res.json({
    summary,
  });

};

module.exports = {
  summarizeNotes,
};