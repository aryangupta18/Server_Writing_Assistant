const express = require("express");
const spellCheckerRoutes = express.Router();


const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

spellCheckerRoutes.post("/spell-check", async (req, res) => {
  const { text } = req.body;
  try {
    const response = await ai.interactions.create({
      model: "gemini-3.5-flash",
      input:
        "you are a helpful writing assistant that checks the given text and provides corrections only in the spellings. give the word with wrong spelling and the corrected word and nothing else. The text to be checked is: " +
        text,
    });
    res.json({ response: response.output_text });
  } catch (error) {
    console.error("Error analyzing text:", error);
    res.status(500).json({
      error:
        "An error occurred while analyzing the text." +
        ` ${error.message}`,
    });
  }
});

module.exports = spellCheckerRoutes;
