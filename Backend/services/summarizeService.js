const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const summarizeText = async (notes) => {
  console.log("Gemini service called");

 const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: `
Return ONLY bullet points.

STRICT RULES:
- Do not write any introduction.
- Do not write "Here is the summary".
- Do not write any heading.
- Do not write any conclusion.
- Every line must start with •
- Maximum 8 bullet points.
- Keep only important information.

TEXT:
${notes}
`,
});

  return response.text;
};

module.exports = {
  summarizeText,
};