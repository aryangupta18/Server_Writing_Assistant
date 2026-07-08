const express = require('express');
const grammarCheckerRoutes = express.Router();

const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

grammarCheckerRoutes.post('/grammar-check', async (req, res) => {
    const { text } = req.body;
  try {
    const response = await ai.interactions.create({
      model: "gemini-3.5-flash",
      input:
        "you are a helpful writing assistant that analyzes the given text and provides corrections in the grammar. give only the corrected text and nothing else. The text to be checked is: " +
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

module.exports = grammarCheckerRoutes;