require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function analyzeAppearance(imageUrl) {

  const prompt = `
You are Twinn.live's Appearance AI.

Analyze the uploaded product image.

Return JSON only.

{
  "product_name":"",
  "category":"",
  "primary_color":"",
  "secondary_color":"",
  "background":"",
  "lighting":"",
  "quality_score":"",
  "suggestions":[]
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `${prompt}\nImage URL: ${imageUrl}`
  });

  return response.text;
}

module.exports = analyzeAppearance;