require("dotenv").config();

const fs = require("fs");

const { GoogleGenAI } = require("@google/genai");

const prompt =
require("../prompts/appearancePrompt");

const ai =
new GoogleGenAI({

apiKey:
process.env.GEMINI_API_KEY

});

async function analyzeAppearance(imagePath){

const imageBytes =
fs.readFileSync(imagePath);

const response =
await ai.models.generateContent({

model:"gemini-2.5-flash",

contents:[

{

text:prompt

},

{

inlineData:{

mimeType:"image/jpeg",

data:imageBytes.toString("base64")

}

}

]

});

return response.text;

}

module.exports =
analyzeAppearance;