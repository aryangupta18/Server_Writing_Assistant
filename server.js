require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const analyzeRoutes = require("./routes/analyze");
const spellCheckerRoutes = require("./routes/spellChecker");
const grammarCheckerRoutes = require("./routes/grammerChecker");

//! Middleware
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;

//! Routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use("/api", analyzeRoutes);
app.use("/api", grammarCheckerRoutes);
app.use("/api", spellCheckerRoutes);

//! Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
