const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateQuiz = async (notes) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
Create 5 quiz questions from these notes.

Rules:
- Questions only.
- Number each question.
- No answers.
- Keep questions concise.

Notes:
${notes}
`,
  });

  return response.text;
};

module.exports = {
  generateQuiz,
};