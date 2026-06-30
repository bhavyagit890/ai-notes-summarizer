const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateMCQ = async (notes) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",

  contents: `
You MUST create exactly 5 MCQs.

FORMAT EXAMPLE:

1. What is React?

A. Database
B. JavaScript Library
C. Operating System
D. Browser

Answer: B

Every question MUST contain:
- Question
- A option
- B option
- C option
- D option
- Answer

DO NOT generate short answer questions.
DO NOT generate fill in the blanks.
DO NOT skip options.

Notes:
${notes}
`,
  }); 
console.log(response.text);
  return response.text;
};

module.exports = {
  generateMCQ,
};