const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
mongoose
  .connect("mongodb+srv://faang:hello123@cluster0.dlgk1lq.mongodb.net/faang")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Connection Failed:", err));

// ✅ Schema
const QuizSchema = new mongoose.Schema({
  category: String,
  id: String,
  correctAnswer: String,
  incorrectAnswers: [String],
  question: { text: String },
});

// ✅ Model
const Quiz = mongoose.model("question", QuizSchema, "questions");

// ✅ Routes
app.get("/", (req, res) => {
  res.send("🚀 Quiz Server Running");
});

// Get all questions
app.get("/getAll", async (req, res) => {
  try {
    const data = await Quiz.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get questions by category
app.get("/getCategory/:name", async (req, res) => {
  try {
    const categoryName = req.params.name;
    const data = await Quiz.find({ category: categoryName });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Start Server
app.listen(3500, () =>
  console.log("✅ Server started at http://localhost:3500")
);
