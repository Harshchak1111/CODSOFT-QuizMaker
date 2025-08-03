const Quiz = require("../models/Quiz")

exports.createQuiz = async (req, res) => {
  const { title, questions, creator } = req.body
  const quiz = await Quiz.create({ title, questions, creator })
  res.json(quiz)
}

exports.listQuizzes = async (req, res) => {
  const quizzes = await Quiz.find().populate("creator", "username")
  res.json(quizzes)
}

exports.getQuiz = async (req, res) => {
  const quiz = await Quiz.findById(req.params.id)
  res.json(quiz)
}