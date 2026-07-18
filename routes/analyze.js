const express = require("express");
const analyzeRoutes = express.Router();
const axios = require("axios");

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

analyzeRoutes.post("/analyze", async (req, res) => {
  const { text } = req.body;
  try {
    const response = await ai.interactions.create({
      model: "gemini-3.5-flash",
      input:
        "you are a helpful assistant that analyzes the given text and provides corrections in the grammar, check for the mistakes in the sentence, correct them and improve the writing style by rephrasing. Only respond with the corrected text and nothing else. Give three different suggestions for improving the writing style. Those three suggestions should be in this format: 1) ..., 2) ..., 3) ... and no styles in the text and make sure that they are in different lines . The text to be checked is: " +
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

module.exports = analyzeRoutes;
