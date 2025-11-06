require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

async function main(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      // contents: "Give me details about Imperial College London",
      contents: prompt,
    });
    // console.log(response);
    // console.log(response?.text);
    return response?.text;
  } catch (error) {
    console.log("Err @gemini_search: ", error);
  }
}

// main(); // no top-level await

module.exports = main;
