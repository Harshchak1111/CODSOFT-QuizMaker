const mongoose = require("mongoose")
const QuizSchema = new mongoose.Schema({
  title: String,
  questions: [
    {
      question: String,
      options: [String],
      correctAnswer: Number
    }
  ],
  creator: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
})
module.exports = mongoose.model("Quiz", QuizSchema)